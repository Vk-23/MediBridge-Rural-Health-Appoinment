import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('connected', () => console.log("Database Connected"))
<<<<<<< HEAD
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`)
=======
    await mongoose.connect(`${process.env.MONGODB_URI}/MediBridge-Rural Health Appointment`)
>>>>>>> 62a9b00f7083e216acb789e8418dce4516cd29e3

}

export default connectDB;
<<<<<<< HEAD

// Do not use '@' symbol in your databse user's password else it will show an error.
=======
>>>>>>> 62a9b00f7083e216acb789e8418dce4516cd29e3
