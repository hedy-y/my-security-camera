const AWS = require('aws-sdk');

// Create IAM service object
const iam = new AWS.IAM({
  region: 'eu-west-2'
});

const userName = 'security-camera-user';
const policyName = 'SecurityCameraS3Policy';
const bucketName = 'your-security-camera-bucket';

// Step 1: Create IAM User
console.log('Step 1: Creating IAM user...');
iam.createUser({ UserName: userName }, (err, data) => {
  if (err) {
    if (err.code === 'EntityAlreadyExists') {
      console.log('User already exists. Proceeding to attach policy...');
      attachS3Policy();
    } else {
      console.log('Error creating user:', err);
    }
  } else {
    console.log(' User created successfully:', data.User.UserName);
    attachS3Policy();
  }
});

// Step 2: Attach S3 Permissions Policy
function attachS3Policy() {
  console.log('\nStep 2: Attaching S3 permissions...');
  
  const s3Policy = {
    Version: '2012-10-17',
    Statement: [
      {
        Effect: 'Allow',
        Action: [
          's3:GetObject',
          's3:PutObject',
          's3:DeleteObject',
          's3:ListBucket'
        ],
        Resource: [
          rn:aws:s3:::}{bucketName}/*,
          rn:aws:s3:::}{bucketName}
        ]
      }
    ]
  };

  const policyParams = {
    UserName: userName,
    PolicyName: policyName,
    PolicyDocument: JSON.stringify(s3Policy)
  };

  iam.putUserPolicy(policyParams, (err, data) => {
    if (err) {
      console.log('Error attaching policy:', err);
    } else {
      console.log(' S3 policy attached successfully');
      createAccessKeys();
    }
  });
}

// Step 3: Create Access Keys
function createAccessKeys() {
  console.log('\nStep 3: Creating access keys...');
  
  iam.createAccessKey({ UserName: userName }, (err, data) => {
    if (err) {
      console.log('Error creating access keys:', err);
    } else {
      console.log(' Access keys created successfully');
      console.log('\n=== IAM USER CREATED ===');
      console.log('User Name:', userName);
      console.log('Access Key ID:', data.AccessKey.AccessKeyId);
      console.log('Secret Access Key:', data.AccessKey.SecretAccessKey);
      console.log('\n  SAVE THESE CREDENTIALS - You will not see the secret key again!');
      console.log('\nS3 Permissions:');
      console.log('- GetObject (read files)');
      console.log('- PutObject (upload files)');
      console.log('- DeleteObject (delete files)');
      console.log('- ListBucket (list contents)');
      console.log('\nBucket:', bucketName);
    }
  });
}
