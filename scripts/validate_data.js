#!/usr/bin/env node

/**
 * Trade Union Ancestry Data & Graph Integrity Validator
 * Checks JSON schema compliance, reference resolution, and chronological coherence.
 */

const fs = require('fs');
const path = require('path');

const LINEAGES_DIR = path.join(__dirname, '../data/lineages');
const AFFILIATES_FILE = path.join(__dirname, '../data/tuc_affiliates.json');

function validateDataset(filePath) {
  console.log(`\n==================================================`);
  console.log(`Validating: ${path.basename(filePath)}`);
  console.log(`==================================================`);

  let rawData;
  try {
    rawData = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    console.error(`❌ Could not read file: ${err.message}`);
    return false;
  }

  let data;
  try {
    data = JSON.parse(rawData);
  } catch (err) {
    console.error(`❌ JSON syntax error: ${err.message}`);
    return false;
  }

  const errors = [];
  const warnings = [];

  // Required top-level fields
  if (!data.affiliate_id) errors.push('Missing affiliate_id');
  if (!data.canonical_name) errors.push('Missing canonical_name');
  if (!Array.isArray(data.nodes)) errors.push('Missing or invalid nodes array');
  if (!Array.isArray(data.events)) errors.push('Missing or invalid events array');
  if (!Array.isArray(data.sources)) errors.push('Missing or invalid sources array');

  if (errors.length > 0) {
    errors.forEach(e => console.error(`❌ ${e}`));
    return false;
  }

  const nodeMap = new Map();
  const sourceMap = new Map();

  // Index Sources
  data.sources.forEach((src, idx) => {
    if (!src.source_id) {
      errors.push(`Source at index ${idx} missing source_id`);
    } else if (sourceMap.has(src.source_id)) {
      errors.push(`Duplicate source_id: '${src.source_id}'`);
    } else {
      sourceMap.set(src.source_id, src);
    }
  });

  // Index and Validate Nodes
  data.nodes.forEach((node, idx) => {
    if (!node.id) {
      errors.push(`Node at index ${idx} missing id`);
      return;
    }
    if (nodeMap.has(node.id)) {
      errors.push(`Duplicate node id: '${node.id}'`);
      return;
    }
    nodeMap.set(node.id, node);

    if (!node.canonical_name) errors.push(`Node '${node.id}' missing canonical_name`);
    if (typeof node.founded_year !== 'number') errors.push(`Node '${node.id}' missing or non-numeric founded_year`);

    if (node.dissolved_year && node.dissolved_year < node.founded_year) {
      errors.push(`Node '${node.id}' dissolved_year (${node.dissolved_year}) before founded_year (${node.founded_year})`);
    }

    if (Array.isArray(node.source_ids)) {
      node.source_ids.forEach(sid => {
        if (!sourceMap.has(sid)) {
          warnings.push(`Node '${node.id}' references undefined source_id '${sid}'`);
        }
      });
    }
  });

  // Validate Events & Graph Edges
  const eventIds = new Set();
  data.events.forEach((ev, idx) => {
    if (!ev.event_id) {
      errors.push(`Event at index ${idx} missing event_id`);
      return;
    }
    if (eventIds.has(ev.event_id)) {
      errors.push(`Duplicate event_id: '${ev.event_id}'`);
    }
    eventIds.add(ev.event_id);

    if (!ev.event_type) errors.push(`Event '${ev.event_id}' missing event_type`);
    if (typeof ev.year !== 'number') errors.push(`Event '${ev.event_id}' missing or non-numeric year`);

    // Target node exists
    if (!ev.target_union_id) {
      errors.push(`Event '${ev.event_id}' missing target_union_id`);
    } else if (!nodeMap.has(ev.target_union_id)) {
      errors.push(`Event '${ev.event_id}' target '${ev.target_union_id}' not found in nodes`);
    }

    // Source nodes exist
    if (!Array.isArray(ev.source_union_ids) || ev.source_union_ids.length === 0) {
      errors.push(`Event '${ev.event_id}' has empty or invalid source_union_ids`);
    } else {
      ev.source_union_ids.forEach(srcId => {
        if (!nodeMap.has(srcId)) {
          errors.push(`Event '${ev.event_id}' source '${srcId}' not found in nodes`);
        } else {
          const srcNode = nodeMap.get(srcId);
          if (srcNode.founded_year > ev.year) {
            errors.push(`Event '${ev.event_id}' occurs in ${ev.year}, but source union '${srcId}' founded in ${srcNode.founded_year}`);
          }
        }
      });
    }

    if (Array.isArray(ev.source_ids)) {
      ev.source_ids.forEach(sid => {
        if (!sourceMap.has(sid)) {
          warnings.push(`Event '${ev.event_id}' references undefined source_id '${sid}'`);
        }
      });
    }
  });

  // Calculate Graph Metrics
  let oldestYear = 9999;
  let oldestUnion = null;
  nodeMap.forEach(n => {
    if (n.founded_year < oldestYear) {
      oldestYear = n.founded_year;
      oldestUnion = n;
    }
  });

  console.log(`\n📊 Dataset Statistics:`);
  console.log(`   - Total Historical Unions (Nodes): ${data.nodes.length}`);
  console.log(`   - Total Transition Events (Edges): ${data.events.length}`);
  console.log(`   - Total Bibliographical Sources:   ${data.sources.length}`);
  if (oldestUnion) {
    console.log(`   - Earliest Root Ancestor:         ${oldestUnion.canonical_name} (${oldestYear})`);
  }

  if (warnings.length > 0) {
    console.log(`\n⚠️  Warnings (${warnings.length}):`);
    warnings.forEach(w => console.warn(`   ⚠️  ${w}`));
  }

  if (errors.length > 0) {
    console.log(`\n❌ Validation Failed with ${errors.length} error(s):`);
    errors.forEach(e => console.error(`   ❌ ${e}`));
    return false;
  }

  console.log(`\n✅ Graph integrity & schema validation passed!`);
  return true;
}

function run() {
  console.log('Validating Master Affiliates Directory...');
  if (!fs.existsSync(AFFILIATES_FILE)) {
    console.error(`❌ Master affiliates file missing: ${AFFILIATES_FILE}`);
    process.exit(1);
  }
  const affs = JSON.parse(fs.readFileSync(AFFILIATES_FILE, 'utf8'));
  console.log(`✅ Loaded ${affs.total_affiliates} affiliates from master directory.`);

  if (!fs.existsSync(LINEAGES_DIR)) {
    fs.mkdirSync(LINEAGES_DIR, { recursive: true });
  }

  const files = fs.readdirSync(LINEAGES_DIR).filter(f => f.endsWith('.json'));
  if (files.length === 0) {
    console.log('\nℹ️ No lineage datasets found in data/lineages/ yet.');
    return;
  }

  let allPassed = true;
  files.forEach(f => {
    const filePath = path.join(LINEAGES_DIR, f);
    const ok = validateDataset(filePath);
    if (!ok) allPassed = false;
  });

  if (!allPassed) {
    process.exit(1);
  }
}

run();
