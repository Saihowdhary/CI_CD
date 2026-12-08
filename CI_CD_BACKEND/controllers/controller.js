import mongoose from "mongoose";
import model from "../models/model.js";

export async function getData(req, res) {
  try {
    const data = await model.find();
    res.status(200).json(data);
  }
  catch (error) {
    res.status(500).send("Internal Server Error");
  }
}

export async function postData(req, res) {
  try {
    const { name, age } = req.body;
    const user = await model.create({ name, age });
    res.status(201).json({ message: "Data saved successfully", data: user });
  } catch (error) {
    console.error("Failed to save data:", error);
    res.status(500).json({ message: "Failed to save data" });
  }
}

export async function deleteData(req, res) {
  try {
    const { name } = req.params;
    const deletedData = await model.findOneAndDelete({ name });
    if (!deletedData) {
      return res.status(404).send("Data not found");
    }
    res.status(200).send("Data deleted successfully");
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
}

export async function updateData(req, res) {
  try{
    const {name}= req.params;
    const { age } = req.body;
    const updatedData = await model.findOneAndReplace(name,{name,age},{new:true}); 
    if (!updatedData) {
      return res.status(404).send("Data not found");  
    }
    res.status(200).send("Data updated successfully: " + updatedData);
  }
  catch (error) {
    res.status(500).send("Internal Server Error");
  }
}
