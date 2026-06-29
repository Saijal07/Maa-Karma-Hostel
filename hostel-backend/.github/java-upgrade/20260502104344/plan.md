# Upgrade Plan: hostel-backend (20260502104344)

- **Generated**: May 2, 2026, 10:43 AM
- **HEAD Branch**: main
- **HEAD Commit ID**: (will be updated during execution)

## Available Tools

**JDKs**

- JDK 17.0.12: C:\Program Files\Java\jdk-17 (alternate versions available)
- JDK 21.0: (current project JDK, used by step 2 - not listed but project configures it)
- JDK 25.0.1: C:\Program Files\Java\jdk-25 (required by step 3+)
- JDK 25.0.2: C:\Users\hp\.jdks\openjdk-25.0.2 (alternative, required by step 3+)

**Build Tools**

- Maven 3.9.15: C:\Program Files\apache-maven-3.9.15 (compatible with Java 25)
- Maven 3.9.12: C:\Program Files\apache-maven-3.9.12 (compatible with Java 25)
- Maven Wrapper: 3.9.14 (current wrapper version, compatible with Java 25)

## Guidelines

> Note: You can add any specific guidelines or constraints for the upgrade process here if needed, bullet points are preferred.

- No special build requirements identified
- Project uses Maven wrapper for consistency
- PostgreSQL database integration requires no code changes for Java 25
- All dependencies are managed through Spring Boot parent POM

## Options

- Working branch: appmod/java-upgrade-20260502104344
- Run tests before and after the upgrade: true

## Upgrade Goals

- **Primary Goal**: Upgrade Java runtime from Java 21 LTS to Java 25 LTS
- **Framework**: Spring Boot 3.5.14 (maintain current version - already compatible with Java 25)

## Technology Stack

| Technology/Dependency        | Current | Min Compatible | Why Incompatible                                   |
| ---------------------------- | ------- | -------------- | -------------------------------------------------- |
| Java                         | 21      | 25             | User requested upgrade to Java 25 LTS              |
| Spring Boot                  | 3.5.14  | 3.5.14         | Already compatible with Java 25                    |
| Maven (wrapper)              | 3.9.14  | 3.9.0          | Current version fully supports Java 25             |
| spring-boot-starter-data-jpa | 3.5.14  | 3.5.14         | Inherited from parent, compatible with Java 25     |
| spring-boot-starter-security | 3.5.14  | 3.5.14         | Inherited from parent, compatible with Java 25     |
| spring-boot-starter-web      | 3.5.14  | 3.5.14         | Inherited from parent, compatible with Java 25     |
| Flyway                       | 10.x    | 10.x           | Compatible with Java 25, no migration needed       |
| PostgreSQL Driver            | Latest  | Latest         | Fully compatible with Java 25                      |
| Lombok                       | 1.18.x  | 1.18.x         | Compatible with Java 25 (no version change needed) |
| JJWT                         | 0.11.5  | 0.11.5         | Compatible with Java 25                            |

## Derived Upgrades

None required. The project's Spring Boot version (3.5.14) already provides full Java 25 compatibility. No transitive dependency upgrades are necessary.

## Upgrade Steps

- **Step 1: Setup Environment**
  - **Rationale**: Ensure Java 25 JDK is available on the system for compilation and testing. This is a prerequisite for the upgrade.
  - **Changes to Make**:
    - Verify JDK 25.0.1 or 25.0.2 is installed and accessible
    - Confirm Maven 3.9+ is available (wrapper already has 3.9.14)
    - No code changes in this step
  - **Verification**: `java -version` should report Java 25.x; `mvn -v` should report Maven 3.9+. Expected Result: Both tools available and correct versions confirmed.

- **Step 2: Setup Baseline (Optional - Run with Current JDK 21)**
  - **Rationale**: Establish a baseline of compilation and test pass rate with the current Java 21 configuration. This provides acceptance criteria for the upgrade.
  - **Changes to Make**:
    - No code changes
    - Run baseline compile and test with JDK 21
    - Document current test pass rate
  - **Verification**: Command: `mvn clean compile test-compile -q && mvn clean test -q` with JDK 21 configured. Expected Result: All tests pass (100% baseline); code compiles successfully.

- **Step 3: Update Java Version Property to Java 25**
  - **Rationale**: Update the project's target Java version from 21 to 25. This single property change signals to Maven plugins and the compiler to target Java 25 bytecode.
  - **Changes to Make**:
    - Update `<java.version>21</java.version>` to `<java.version>25</java.version>` in pom.xml
    - Verify no code breaking changes are needed (Java 25 is backward compatible with Java 21 for this codebase)
  - **Verification**: Command: `mvn clean test-compile -q` with JDK 25 configured. Expected Result: Compilation succeeds with no errors; test classes compile successfully.

- **Step 4: Final Validation (Resolve All Test Failures)**
  - **Rationale**: Verify the upgrade is complete by achieving 100% test pass rate with Java 25. Fix any test failures encountered. This step is iterative and continues until all tests pass.
  - **Changes to Make**:
    - Fix any test failures by applying necessary code changes
    - No dependency version changes expected (Spring Boot 3.5.14 is stable with Java 25)
    - Document any workarounds or limitations if genuine unfixable issues exist
  - **Verification**: Command: `mvn clean test -q` with JDK 25 configured. Expected Result: All tests pass (100% pass rate matching or exceeding baseline).

## Key Challenges

None anticipated. This is a routine LTS-to-LTS upgrade within the same Spring Boot major version family.

**Backward Compatibility**: Java 25 maintains strong backward compatibility with Java 21. No source-level breaking changes detected in the project code.

**Build Tool Compatibility**: Maven wrapper version 3.9.14 is already compatible with Java 25. No wrapper upgrade needed.
