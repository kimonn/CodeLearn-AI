// Empty shim file for Node.js modules that should not be resolved in browser environment
// This file is used by Turbopack to alias fs, net, and tls modules
// These modules are not available in the browser and should resolve to empty objects
module.exports = {
  // Empty exports to prevent errors when these modules are imported
};