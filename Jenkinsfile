@Library('ods-jenkins-shared-library@4.x') _

odsComponentPipeline(
  imageStreamTag: 'ods/jenkins-agent-nodejs22:4.x',
  branchToEnvironmentMapping: [
    'master': 'dev',
    'feature/': 'dev',
  ]
) { context ->
  odsComponentFindOpenShiftImageOrElse(context) {
    stageInstallDependencies(context)

    // Run tests (no type checking since we're using JavaScript)
    stageUnitTest(context)

    stageBuild(context)
    odsComponentStageScanWithSonar(context)
    odsComponentStageBuildOpenShiftImage(context)
  }
  odsComponentStageRolloutOpenShiftDeployment(context)
}

def stageInstallDependencies(def context) {
  stage('Install Dependencies') {
    sh "npm ci --prefer-offline --no-audit --no-fund"
  }
}

def stageUnitTest(def context) {
  stage('Unit Test') {
    sh "npm run test:ci"
  }
}

def stageBuild(def context) {
  stage('Build') {
    // Generate favicon before building
    sh "npm run generate-favicon"
    
    // Build frontend only (no backend needed)
    sh "npm run build:client"

    // Copy built static files to docker context
    sh "cp -r dist docker/"
  }
}
