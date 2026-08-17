# Trade Union Ancestry (TUC Affiliates Lineage Database)

A comprehensive, academically rigorous historical database tracking the lineage, mergers, splits, name changes, and statutory transitions of all **48 trade unions affiliated to the Trades Union Congress (TUC)** in the United Kingdom.

---

## 📊 Portfolio Overview

- **TUC Affiliates Covered**: 48 of 48 (100%)
- **Historical Union Entities (Nodes)**: 223 distinct trade unions and craft societies
- **Transition Events (Edges)**: 113 statutory amalgamations, transfers of engagements, dissolutions, and reconstitutions
- **Historical Scope**: From 1802 (*National Union of Sheet Metal Workers*) to the present day
- **Primary & Archival Citations**: 210+ references (Warwick Modern Records Centre collections, Certification Office statutory registers, Arthur Marsh's 6-volume *Historical Directory of Trade Unions*, British Library, and union centenary histories)

---

## 🗂️ Project Structure

```
union-ancestry/
├── data/
│   ├── tuc_affiliates.json      # Master registry of all 48 TUC affiliated unions
│   ├── schemas/
│   │   └── lineage_schema.json  # Formal JSON Schema contract for union graph lineages
│   └── lineages/                # 48 verified lineage datasets (JSON)
│       ├── unite.json           # Unite the Union (39 nodes, 25 events)
│       ├── cwu.json             # Communication Workers Union (19 nodes, 8 events)
│       ├── gmb.json             # GMB (14 nodes, 9 events)
│       ├── unison.json          # UNISON (14 nodes, 8 events)
│       ├── community.json       # Community (13 nodes, 8 events)
│       ├── rmt.json             # RMT (12 nodes, 7 events)
│       ├── pcs.json             # PCS (10 nodes, 5 events)
│       ├── neu.json             # NEU (8 nodes, 5 events)
│       ├── prospect.json        # Prospect (8 nodes, 5 events)
│       ├── nautilus.json        # Nautilus International (8 nodes, 5 events)
│       ├── num.json             # NUM (7 nodes, 1 event)
│       ├── usdaw.json           # USDAW (7 nodes, 4 events)
│       ├── ucu.json             # UCU (7 nodes, 4 events)
│       └── ... (48 total)
├── docs/
│   ├── research_status.md       # Master research tracker table across all 48 affiliates
│   └── dossiers/                # Comprehensive historical monographs with Mermaid charts
│       ├── unite.md
│       ├── cwu.md
│       ├── gmb.md
│       ├── unison.md
│       ├── rmt.md
│       └── ... (40+ monographs)
└── scripts/
    └── validate_data.py         # Automated data integrity & graph consistency test suite
```

---

## ⚙️ Data Validation & Integrity Checks

All datasets are verified against graph consistency rules (no dangling references, valid chronological intervals, and source ID resolution):

```bash
# Run the automated validation suite across all 48 affiliate lineages
python3 scripts/validate_data.py
```

---

## 📜 Historiographical Methodology & Sources

Every entity in this dataset is anchored in British industrial relations historiography:
1. **Statutory Legal Basis**: Tracing mergers under the *Trade Union Act 1871*, *Trade Union (Amalgamations, etc.) Act 1964*, and *Trade Union and Labour Relations (Consolidation) Act 1992*.
2. **Archival Collections**: Incorporating Modern Records Centre (MRC) accession codes at the University of Warwick (e.g. `MSS.126` for TGWU, `MSS.259` for ASE/AEU, `MSS.135` for BALPA).
3. **Statutory Certification**: UK Certification Officer annual report registrations.
4. **Academic Bibliography**: Arthur Marsh, Victoria Ryan, and John B. Smethurst's *Historical Directory of Trade Unions* (Vols 1–6).
