// Fills {{KEY}} placeholders in the pages written in this repo from src/config/versions.json.
// Runs as Docusaurus' markdown preprocessor, before MDX parses the page, so it works in prose,
// inline code and code blocks. Generated reference pages are filled at import and skipped here.
// Keys: DOCS_LABEL, PLATFORM_TRAIN, CONTROLLER_VERSION, IOFOGCTL_VERSION, OPERATOR_VERSION,
// ROUTER_VERSION, NATS_VERSION, EDGELET_VERSION, CONSOLE_VERSION, GO_SDK_VERSION, ONNX_VERSION.
// An unknown key fails the build.
import versions from '../config/versions.json';

const VALUES: Record<string, string> = {
  DOCS_LABEL: versions.docsLabel,
  PLATFORM_TRAIN: versions.platformTrain,
  CONTROLLER_VERSION: versions.controllerVersion,
  IOFOGCTL_VERSION: versions.iofogctlVersion,
  OPERATOR_VERSION: versions.operatorVersion,
  ROUTER_VERSION: versions.routerVersion,
  NATS_VERSION: versions.natsVersion,
  EDGELET_VERSION: versions.edgeletVersion,
  CONSOLE_VERSION: versions.consoleVersion,
  GO_SDK_VERSION: versions.goSdkVersion,
  ONNX_VERSION: versions.onnxVersion,
};

export default function fillVersions({ filePath, fileContent }: { filePath: string; fileContent: string }): string {
  if (filePath.includes('/docs/reference/') || !fileContent.includes('{{')) return fileContent;
  return fileContent.replace(/\{\{([A-Z_]+)\}\}/g, (m, key: string) => {
    if (VALUES[key] === undefined) throw new Error(`${filePath}: unknown placeholder ${m}`);
    return VALUES[key];
  });
}
