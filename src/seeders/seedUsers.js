const bcrypt = require("bcrypt");
const User = require("../models/user.model");

const seedUsers = async (targetCount = 500) => {
    const existingUsers = await User.countDocuments();

    if (existingUsers >= targetCount) {
        console.log(`Users already exist (${existingUsers})`);
        return;
    }

    const usersToCreate = targetCount - existingUsers;

    console.log(`Creating ${usersToCreate} users...`);

    const hashedPassword = await bcrypt.hash("Password@123", 10);

    const users = [];

    for (let i = 1; i <= usersToCreate; i++) {
        users.push({
            name: `User ${existingUsers + i}`,
            email: `user${existingUsers + i}@gmail.com`,
            password: hashedPassword,
            role: "user"
        });
    }

    const batchSize = 500;

    for (let i = 0; i < users.length; i += batchSize) {
        await User.insertMany(users.slice(i, i + batchSize));
        console.log(`Inserted ${Math.min(i + batchSize, users.length)} users`);
    }

    console.log("Users seeded.");
};

module.exports = seedUsers;