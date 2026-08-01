const bcrypt = require("bcrypt");

const hash =
  "$2b$10$VG2XWUqkuMsBx8JpT50QUeJVR46MQD1Dr5K7YYuOLGATkVrL9NqIm";

(async () => {
  const result = await bcrypt.compare(
    "Archanadevi@2023",
    hash
  );

  console.log(result);
})();