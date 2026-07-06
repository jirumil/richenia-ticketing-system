import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  const demoAccounts = [
    { name: "Alex Rivera", email: "admin@helpdesk.dev", password: "admin1234", role: "admin" },
    { name: "Jane Cruz", email: "client@helpdesk.dev", password: "client1234", role: "client" },
  ];

  for (const account of demoAccounts) {
    const exists = await User.findOne({ email: account.email });
    if (exists) {
      console.log(`Skipping ${account.email} — already exists.`);
      continue;
    }
    await User.create(account);
    console.log(`Created demo account: ${account.email} (${account.role})`);
  }

  process.exit(0);
};

seed();