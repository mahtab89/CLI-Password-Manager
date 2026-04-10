import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { encrypt, decrypt } from "./crypto.js";
import fs from "fs";
import inquirer from "inquirer";

const argv = yargs(hideBin(process.argv));

//prompt for confirm delete
const confirmDelete = async (site) => {
    const answer = await inquirer.prompt([
        {
            type: "confirm",
            name: "confirmDelete",
            message: `⚠️ Are you sure you want to delete ${site}? This cannot be undone!`,
            default: false,
        },
    ]);
    return answer.confirmDelete;
};

//importing data.json
const filePath = "./data.json";
const loadData = () => {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]", "utf-8");
    }
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
};

//Add credential
argv.command({
    command: "add",
    describe: "Add a new credential",
    builder: {
        site: {
            describe: "website name",
            demandOption: true,
            type: "string",
        },
        username: {
            describe: "Username",
            demandOption: true,
            type: "string",
        },
        password: {
            describe: "Password",
            demandOption: true,
            type: "string",
        },
    },
    handler(argv) {
        try {
            const data = loadData();

            if (data.find((item) => item.site === argv.site)) {
                console.log("Site already exists!!");
                return;
            }

            data.push({
                site: argv.site,
                username: argv.username,
                password: encrypt(argv.password),
            });
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
            console.log(`Added new credential for ${argv.site}`);
        } catch (err) {
            console.log(`Something went wrong : ${err}`);
        }
    },
});

//Get credential
argv.command({
    command: "get",
    describe: "get the password",
    builder: {
        site: {
            describe: "Site name",
            demandOption: true,
            type: "string",
        },
    },
    handler(argv) {
        try {
            const data = loadData();

            const found = data.find((item) => item.site === argv.site);
            if (!found) {
                console.log("No credential found!!");
                return;
            }

            const password = decrypt(found.password);
            console.log(`The password for ${argv.site} is ${password}`);
        } catch (err) {
            console.log(`Something went wrong ${err}`);
        }
    },
});

//Delete credential
argv.command({
    command: "delete",
    describe: "delete a credential",
    builder: {
        site: {
            description: "Site name",
            demandOption: true,
            type: "string",
        },
    },
    handler: async (argv) => {
        const data = loadData();

        const updatedData = data.filter((item) => item.site != argv.site);

        if (data.length === updatedData.length) {
            console.log("No such credential found!!");
        } else {
            const confirm = await confirmDelete(argv.site);
            if (confirm) {
                fs.writeFileSync(
                    filePath,
                    JSON.stringify(updatedData, null, 2),
                );
                console.log(`Deleted credential of ${argv.site}`);
            } else {
                console.log("No credential deleted");
            }
        }
    },
});

//List all credentials
argv.command({
    command: "list",
    description: "List all the crediantials",
    handler() {
        const data = loadData();

        if (data.length === 0) {
            console.log("No ceredentials saved yet!");
            return;
        }

        data.forEach((item, index) => {
            console.log(
                `${index + 1}. ${item.site} (${item.username}) password: "******"`,
            );
        });
    },
});

argv.parse();
