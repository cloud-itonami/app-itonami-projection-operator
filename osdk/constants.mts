export const REPO_FULL_NAME = "cloud-itonami/app-itonami-projection-operator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-projection-operator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.projectionoperatorrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiProjectionOperator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Projection Operator Record Repository" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the standalone app-artifact repository that stores projection-operator records, migration plans, and blueprint metadata extracted from etzhayyim/root." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/projection-operator-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProjectionOperatorRecord": "entityId",
  "MigrationPlan": "entityId",
  "BlueprintDefinition": "entityId",
  "McpActorDefinition": "entityId",
  "ExtractionRecord": "entityId",
  "OperatorQuickstartGuide": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-projection-operator": {
    "objectType": "ProjectionOperatorRecord",
    "primaryKey": "entityId"
  },
  "initiate-migration-plan": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  },
  "verify-extraction-checksum": {
    "objectType": "ExtractionRecord",
    "primaryKey": "entityId"
  },
  "classify-blueprint-isic": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  },
  "declare-mcp-actor-reference": {
    "objectType": "McpActorDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
