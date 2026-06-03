const express = require("express");
const router = express.Router();

const { getDepots, getVehicles } = require("../services/apiService");
const { maximizeImpact } = require("../services/scheduler");

// Adjust path if needed
const Log = require("../../logging_middleware/logger");

router.get("/", async (req, res) => {
  try {
    await Log("backend", "info", "route", "Schedule generation started");

    const depots = await getDepots();
    const vehicles = await getVehicles();

    const schedules = depots.map((depot) => {
      const solution = maximizeImpact(vehicles, depot.MechanicHours);

      return {
        depotId: depot.ID,
        mechanicHours: depot.MechanicHours,
        totalImpact: solution.totalImpact,
        totalTasks: solution.selectedTasks.length,
        tasks: solution.selectedTasks.map((task) => ({
          taskId: task.TaskID,
          duration: task.Duration,
          impact: task.Impact,
        })),
      };
    });

    await Log("backend", "info", "service", "Schedule generated successfully");

    return res.status(200).json({
      success: true,
      data: schedules,
    });
  } catch (error) {
    console.error(error);

    await Log("backend", "error", "handler", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
