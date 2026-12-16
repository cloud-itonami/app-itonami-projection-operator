<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-projection-operator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-projection-operator-v1`
- **Display Name**: Projection Operator Records
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `projectionOperatorRecordsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `projectionOperatorRecordsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintDefinition` (PK: `entityId`) — A blueprint.edn declaration that classifies a projection-operator artifact within the itonami-lib blueprint schema, including ISIC Rev.5 classification and domain tag.
- `ExtractionRecord` (PK: `entityId`) — A generated record documenting the extraction of files from a source repository, including source revision, tree hash, and checksum verification status.
- `McpActorDefinition` (PK: `entityId`) — A declarative record of an MCP actor (e.g. projection-manager-mcp, projection-operator-mcp, po-ui) referenced in AGENTS.md but not implemented in this repository.
- `MigrationPlan` (PK: `entityId`) — A plan record for migrating projection-operator artifacts from a source repository, tracking phases, status, and validation digest.
- `ProjectionOperatorRecord` (PK: `entityId`) — A record representing a projection-operator artifact stored in this repository, including its kind declaration, origin provenance, and declaration URL.
- `OperatorQuickstartGuide` (PK: `entityId`) — A documentation record for the operator quickstart guide, tracking its version, last update, and referenced procedures.
