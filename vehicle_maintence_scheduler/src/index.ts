import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Vehicle Scheduler Running"
  });
});

app.get("/schedule", (req, res) => {
  res.json({
    depot: "Main Depot",
    vehiclesScheduled: 5,
    totalProfit: 25000
  });
});

app.get("/schedule/1", (req, res) => {
  res.json({
    depotId: 1,
    vehiclesScheduled: 2,
    vehicles: [
      {
        vehicleId: 101,
        type: "Truck"
      },
      {
        vehicleId: 102,
        type: "Bus"
      }
    ]
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Vehicle Scheduler running on port ${PORT}`);
});