import { readFile, realpath } from "node:fs/promises";
import { homedir } from "node:os";
import {
  basename,
  dirname,
  isAbsolute,
  join,
  parse,
  relative,
  resolve,
} from "node:path";

export const TEST_USER_HOME_VARIABLE = "RKC_TEST_USER_HOME";
export const TEST_ROOT_MARKER = ".rkc-test-root.json";

export async function resolveUserHome(testUserHome?: string): Promise<string> {
  if (testUserHome === undefined) return resolve(homedir());
  if (!isAbsolute(testUserHome)) {
    throw new Error(`${TEST_USER_HOME_VARIABLE} must be an absolute path.`);
  }

  const resolvedHome = resolve(testUserHome);
  const canonicalHome = await realpath(resolvedHome);
  const canonicalRealHome = await realpath(resolve(homedir()));
  const root = parse(canonicalHome).root;
  if (
    pathsEqual(canonicalHome, root) ||
    pathsEqual(canonicalHome, canonicalRealHome)
  ) {
    throw new Error(
      "The test user home must not be a filesystem root or real user home.",
    );
  }
  if (
    basename(resolvedHome).toLowerCase() !== "user-home" ||
    basename(canonicalHome).toLowerCase() !== "user-home"
  ) {
    throw new Error(
      "The test user home must be the user-home child of one test root.",
    );
  }

  const testRoot = dirname(resolvedHome);
  const canonicalTestRoot = await realpath(testRoot);
  const marker: unknown = JSON.parse(
    await readFile(join(testRoot, TEST_ROOT_MARKER), "utf8"),
  );
  const markerRoot =
    typeof marker === "object" && marker !== null && "root" in marker
      ? await canonicalizeExistingPath(String(marker.root))
      : undefined;
  if (
    markerRoot === undefined ||
    !pathsEqual(markerRoot, canonicalTestRoot) ||
    !pathsEqual(dirname(canonicalHome), canonicalTestRoot)
  ) {
    throw new Error("The test root marker does not authorize this user home.");
  }

  const child = relative(canonicalTestRoot, canonicalHome);
  if (child === "" || child.startsWith("..") || isAbsolute(child)) {
    throw new Error(
      "The test user home must remain beneath its marked test root.",
    );
  }
  return canonicalHome;
}

async function canonicalizeExistingPath(
  candidate: string,
): Promise<string | undefined> {
  try {
    return await realpath(resolve(candidate));
  } catch {
    return undefined;
  }
}

export function pathsEqual(left: string, right: string): boolean {
  const normalizedLeft = resolve(left);
  const normalizedRight = resolve(right);
  return process.platform === "win32"
    ? normalizedLeft.toLowerCase() === normalizedRight.toLowerCase()
    : normalizedLeft === normalizedRight;
}
