require("dotenv").config();

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const medicineSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		brandName: { type: String, required: true, trim: true },
		genericName: { type: String, required: true, trim: true },
		strength: { type: String, required: true, trim: true },
		category: { type: String, required: true, trim: true },
		batchNumber: { type: String, required: true, trim: true },
		quantity: { type: Number, required: true, min: 0 },
		minimumStock: { type: Number, required: true, min: 0 },
		initialCost: { type: Number, required: true, min: 0 },
		sellingPrice: { type: Number, required: true, min: 0 },
		manufacturingDate: { type: Date, required: true },
		expiryDate: { type: Date, required: true },
		supplierName: { type: String, required: true, trim: true },
		invoiceNumber: { type: String, required: true, trim: true },
		bill: {
			name: { type: String, required: true },
			type: { type: String, required: true },
			size: { type: Number, required: true, min: 1 },
		},
		status: { type: String, enum: ["Listed", "Not Listed"], default: "Not Listed" },
		hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital" },
	},
	{ timestamps: true }
);

const hospitalSchema = new mongoose.Schema(
	{
		hospitalName: { type: String, required: true, trim: true },
		registrationNumber: { type: String, required: true, unique: true, trim: true },
		contactPerson: { type: String, required: true, trim: true },
		email: { type: String, required: true, unique: true, lowercase: true, trim: true },
		phone: { type: String, required: true, trim: true },
		address: { type: String, required: true, trim: true },
		city: { type: String, required: true, trim: true },
		state: { type: String, required: true, trim: true },
		pincode: { type: String, required: true, trim: true },
		passwordHash: { type: String, required: true },
		documents: {
			registrationCertificate: String,
			hospitalLicense: String,
			gstCertificate: String,
			authorizationLetter: String,
		},
		verificationStatus: { type: String, enum: ["Pending", "Verified", "Rejected"], default: "Pending" },
	},
	{ timestamps: true }
);

const Medicine = mongoose.model("Medicine", medicineSchema);
const Hospital = mongoose.model("Hospital", hospitalSchema);

app.get("/api/health", (request, response) => {
	response.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.get("/api/medicines", async (request, response) => {
	try {
		response.json(await Medicine.find().sort({ createdAt: -1 }));
	} catch (error) {
		response.status(500).json({ message: "Unable to load medicines." });
	}
});

app.get("/api/medicines/search", async (request, response) => {
	try {
		const query = String(request.query.q || "");
		const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
		response.json(await Medicine.find({ $or: [{ name: pattern }, { brandName: pattern }, { genericName: pattern }, { batchNumber: pattern }] }));
	} catch (error) {
		response.status(500).json({ message: "Unable to search medicines." });
	}
});

app.post("/api/medicines", async (request, response) => {
	try {
		if (new Date(request.body.expiryDate) <= new Date(request.body.manufacturingDate)) {
			return response.status(400).json({ message: "Expiry date must be later than manufacturing date." });
		}
		const medicine = await Medicine.create(request.body);
		response.status(201).json(medicine);
	} catch (error) {
		response.status(400).json({ message: error.message });
	}
});

app.get("/api/medicines/:id", async (request, response) => {
	try {
		const medicine = await Medicine.findById(request.params.id);
		if (!medicine) return response.status(404).json({ message: "Medicine not found." });
		response.json(medicine);
	} catch (error) {
		response.status(400).json({ message: "Invalid medicine id." });
	}
});

app.put("/api/medicines/:id", async (request, response) => {
	try {
		const medicine = await Medicine.findByIdAndUpdate(request.params.id, request.body, { new: true, runValidators: true });
		if (!medicine) return response.status(404).json({ message: "Medicine not found." });
		response.json(medicine);
	} catch (error) {
		response.status(400).json({ message: error.message });
	}
});

app.delete("/api/medicines/:id", async (request, response) => {
	try {
		const medicine = await Medicine.findByIdAndDelete(request.params.id);
		if (!medicine) return response.status(404).json({ message: "Medicine not found." });
		response.json({ message: "Medicine deleted." });
	} catch (error) {
		response.status(400).json({ message: "Invalid medicine id." });
	}
});

app.get("/api/hospitals", async (request, response) => {
	try {
		response.json(await Hospital.find().select("-passwordHash"));
	} catch (error) {
		response.status(500).json({ message: "Unable to load hospitals." });
	}
});

app.post("/api/hospitals", async (request, response) => {
	try {
		const { password, ...hospitalData } = request.body;
		if (!password) return response.status(400).json({ message: "Password is required." });
		const hospital = await Hospital.create({
			...hospitalData,
			passwordHash: await bcrypt.hash(password, 12),
		});
		response.status(201).json(hospital.toObject({ transform: (document, returned) => { delete returned.passwordHash; return returned; } }));
	} catch (error) {
		response.status(400).json({ message: error.message });
	}
});

app.use((error, request, response, next) => {
	response.status(500).json({ message: error.message || "Server error." });
});

const startServer = async () => {
	try {
		await connectDB();
		app.listen(port, () => console.log(`API server running on port ${port}`));
	} catch (error) {
		console.error(`Database startup failed: ${error.message}`);
		process.exitCode = 1;
	}
};

if (require.main === module) startServer();

module.exports = app;
