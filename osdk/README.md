<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gtin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gtin-v1`
- **Display Name**: GTIN Barcode Validation Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gtinBarcodeValidationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gtinBarcodeValidationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BarcodeIdentifier` (PK: `entityId`) — A GTIN-8, UPC-12, EAN-13, JAN-13, or GTIN-14 barcode code submitted for shape and check-digit validation.
- `FormatProfile` (PK: `entityId`) — A configuration record defining the expected shape, length, and modulo-10 rule for a specific GTIN format.
- `Modulo10Rule` (PK: `entityId`) — A rule record encoding the GS1 modulo-10 check-digit algorithm parameters used during barcode validation.
- `ValidationBatch` (PK: `entityId`) — A batch grouping of barcode identifiers submitted together for shape and check-digit validation.
- `ValidationResult` (PK: `entityId`) — The outcome of validating a single barcode identifier against shape and modulo-10 check-digit rules.
- `ExecutionModeRecord` (PK: `entityId`) — Governed execution-mode record controlling whether validation runs in VALIDATE_ONLY or VALIDATE_AND_EXECUTE posture.
