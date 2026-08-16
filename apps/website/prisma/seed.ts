const {PrismaClient} = require('@prisma/client')
const {hashSync} = require('@node-rs/bcrypt');

const prisma = new PrismaClient()

async function main() {

    const password = hashSync("admin123")

    const userSeed = await prisma.user.upsert({
        where: { email: "admin@mail.com" },
        update: {},
        create: {
            email: "admin@mail.com",
            name: "Admin",
            role: "ADMIN",
            password
        }
    })

    console.log({userSeed});
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })