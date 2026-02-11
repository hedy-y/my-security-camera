const AWS = require('aws-sdk');
const fs = require('fs');

// Create S3 service object
const s3 = new AWS.S3({
  region: 'eu-west-2'
});

const bucketName = 'your-security-camera-bucket';
const policyFile = 'bucket-policy.json';

// Read the bucket policy from file
const bucketPolicy = JSON.parse(fs.readFileSync(policyFile, 'utf8'));

const params = {
  Bucket: bucketName,
  Policy: JSON.stringify(bucketPolicy)
};

s3.putBucketPolicy(params, (err, data) => {
  if (err) {
    console.log('Error applying bucket policy:', err);
  } else {
    console.log('Bucket policy applied successfully!');
    console.log('Bucket:', bucketName);
    console.log('Policy set to: Private (Owner access only)');
  }
});
