import NodeCache from "node-cache";

function createCache() {
  return new NodeCache({
    stdTTL: 300, // 5 minutes
  });
}

export default createCache();
