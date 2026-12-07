# Blöcke für `.gitignore`

Die Blöcke, die `werkstatt-einrichten` in die `.gitignore` schreibt. Sie
liegen hier als Text, damit nichts heruntergeladen wird. Jeder Block beginnt
mit seiner Kopfzeile, genau wie hier.

## Basisblock

Kommt immer zuerst.

```gitignore
### werkstatt-einrichten ###
# Platz für die Agenten: Prüf-Logs und Notizen von /code-pruefen und /bauen
.scratch/
.env
.env.*
.DS_Store
*.log
```

## Sprachen

Ein Block pro erkannter Sprache. Das Erkennungszeichen steht über dem
Block. Für eine Sprache ohne Block hier bleibt es beim Basisblock.

### Python

Erkennungszeichen: `pyproject.toml` oder `requirements*.txt`.

```gitignore
### Python ###
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
dist/
*.egg-info/
.eggs/
.venv/
venv/
env/
.pytest_cache/
.mypy_cache/
.ruff_cache/
.coverage
htmlcov/
.tox/
.ipynb_checkpoints
```

### Node

Erkennungszeichen: `package.json`.

```gitignore
### Node ###
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.npm
.eslintcache
coverage/
.next/
.nuxt/
dist/
.cache/
.parcel-cache/
*.tsbuildinfo
```

### Maven

Erkennungszeichen: `pom.xml`.

```gitignore
### Maven ###
target/
pom.xml.tag
pom.xml.releaseBackup
pom.xml.versionsBackup
pom.xml.next
release.properties
dependency-reduced-pom.xml
buildNumber.properties
.mvn/timing.properties
.mvn/wrapper/maven-wrapper.jar
```

### Gradle

Erkennungszeichen: `build.gradle` oder `build.gradle.kts`.

```gitignore
### Gradle ###
.gradle
**/build/
!src/**/build/
gradle-app.setting
!gradle-wrapper.jar
.gradletasknamecache
```

### Go

Erkennungszeichen: `go.mod`.

```gitignore
### Go ###
*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out
go.work
go.work.sum
```

### Terraform

Erkennungszeichen: eine Datei `*.tf`.

```gitignore
### Terraform ###
**/.terraform/*
*.tfstate
*.tfstate.*
crash.log
crash.*.log
*.tfvars
*.tfvars.json
override.tf
override.tf.json
*_override.tf
*_override.tf.json
.terraform.tfstate.lock.info
.terraformrc
terraform.rc
```
