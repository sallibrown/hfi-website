#!/usr/bin/env bash
set -euo pipefail

MAVEN_VERSION=3.9.5
MAVEN_DIR="$(pwd)/.maven/apache-maven-$MAVEN_VERSION"
ZIP_PATH="$(pwd)/.maven/apache-maven-$MAVEN_VERSION-bin.zip"

if [ ! -d "$MAVEN_DIR" ]; then
  echo "Downloading Maven $MAVEN_VERSION..."
  mkdir -p .maven
  curl -sSL "https://archive.apache.org/dist/maven/maven-3/$MAVEN_VERSION/binaries/apache-maven-$MAVEN_VERSION-bin.zip" -o "$ZIP_PATH"
  echo "Extracting Maven..."
  unzip -q "$ZIP_PATH" -d .maven
  rm "$ZIP_PATH"
fi

MVN_CMD="$MAVEN_DIR/bin/mvn"
if [ ! -x "$MVN_CMD" ]; then
  echo "Maven executable not found or not executable: $MVN_CMD" >&2
  exit 1
fi

echo "Starting backend using local Maven..."
"$MVN_CMD" -f "$(pwd)/backend/pom.xml" spring-boot:run
