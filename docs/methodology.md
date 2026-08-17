# Trade Union Ancestry: Research & Historiographical Methodology

## 1. Historical & Legal Context of UK Union Mergers

British trade union genealogy cannot be understood without understanding the statutory evolution of UK labour law governing how trade unions merge and dissolve:

### A. The Friendly Societies Era (Pre-1871)
- Early trade unions operated either clandestinely (under the Combination Acts 1799/1800) or under the guise of mutual-aid **Friendly Societies**.
- Lineages from this era frequently originated as local trade clubs or sick-and-burial funds that met in public houses and maintained strict craft exclusivity.

### B. The Trade Union Act 1871 & Statutory Registration
- Legalized trade unions and introduced the **Registrar of Friendly Societies**, who issued sequential registration numbers with the suffix **'T'** (e.g. *1802T* for TGWU, *006T* for ASLEF).
- Amalgamations required unanimous or overwhelming supermajorities of each branch, severely constraining mergers.

### C. The Trade Union (Amalgamation) Act 1917
- Reduced the merger threshold: required a 50% voting turnout with at least a 20% margin in favor.
- Enabled the initial mega-unions of the interwar period:
  - **AEU** (Amalgamated Engineering Union, 1920)
  - **UPW** (Union of Post Office Workers, 1920)
  - **NUDAW** (National Union of Distributive and Allied Workers, 1921)
  - **TGWU** (Transport and General Workers' Union, 1922)
  - **NUGMW** (National Union of General and Municipal Workers, 1924)

### D. The Trade Union (Amalgamations, etc.) Act 1964
- **The Modern Turning Point**: Allowed unions to amalgamate or transfer engagements with a **simple majority of members voting** (unless union rulebooks explicitly required higher).
- Introduced the widespread statutory mechanism of the **Transfer of Engagements** (*Instrument of Transfer*), allowing smaller unions to be seamlessly absorbed by larger host unions without dissolving the parent organization.
- Triggered the massive merger wave of the 1970s–1990s (ASTMS, MSF, UNISON, CWU, PCS, Unite).

### E. Trade Union and Labour Relations (Consolidation) Act 1992 (TULRCA)
- The current statutory framework (Sections 93–108). All amalgamations and transfers of engagements must be formally registered and approved by the **Certification Officer**.

---

## 2. Event Classification Taxonomy

Every transition edge in our dataset must use one of the following exact event types:

| Event Type | Legal & Historical Definition | Graph Representation |
| :--- | :--- | :--- |
| `AMALGAMATION` | Two or more independent trade unions dissolve their separate identities simultaneously to form an entirely **new corporate entity**. | `[Union A, Union B] -> [Union C (NEW)]` |
| `TRANSFER_OF_ENGAGEMENTS` | A union transfers its assets, liabilities, and membership into an existing recipient union. The recipient union's legal personality continues uninterrupted; the transferring union ceases to exist. | `[Union A] -> [Union B (HOST)]` |
| `NAME_CHANGE` | An existing union formally updates or rebrands its registered name with the Certification Officer or Registrar without altering its continuous legal entity. | `[Union A] -> [Union A (RENAMED)]` |
| `FEDERATION_FORMATION` | Autonomous unions establish a federal coordinating council or confederation while retaining individual registration, rulebooks, and autonomy (e.g. MFGB, ISTC initial phase). | `[Union A, Union B] -> [Federation F]` |
| `SECESSION_BREAKAWAY` | A dissident branch, district, or craft faction separates from a parent union to establish an independent union (e.g. UDM breaking from NUM in 1985; EETPU expulsion/readmission). | `[Parent Union] -> [Seceding Union]` |
| `DISSOLUTION` | A union winds up its affairs, closes its accounts, and lapses from the register without any successor body absorbing its membership. | `[Union A] -> DISSOLVED` |

---

## 3. Authoritative Citation Standards

Every biographical profile and lineage event must reference verifiable historical citations using the following primary sources:

### Primary Scholarly Compendium:
- **Marsh & Ryan / Marsh & Smethurst / Carter & Smethurst**: *Historical Directory of Trade Unions* (6 Volumes, Ashgate / Routledge):
  - *Vol 1*: Non-Manual Unions (1980)
  - *Vol 2*: Engineering, Shipbuilding, Mining, Textiles, etc. (1984)
  - *Vol 3*: Building & Construction, Agriculture, Fishing, Chemicals (1987)
  - *Vol 4*: Transport, Distribution, Media, Entertainment (1994)
  - *Vol 5*: Public Services, Health, Education (2006)
  - *Vol 6*: General Workers, Clothing, Footwear, Leather (2013)

### Archival Collections:
- **Modern Records Centre (MRC), University of Warwick**:
  - Format: `MRC, University of Warwick, Ref: MSS.XXX/XX`
- **The National Archives (TNA), Kew**:
  - Registrar of Friendly Societies files: `TNA FS 7`, `TNA FS 11`, `TNA FS 26`, `TNA FS 27`.

### Statutory Government Registers:
- **Annual Reports of the Certification Officer for Trade Unions and Employers' Associations** (1976–Present).
- **Annual Reports of the Chief Registrar of Friendly Societies** (1871–1975).
