import {defaultWindows} from "./planner.js";
// First run is intentionally empty. All personal data is entered by the user
// or imported from their own local backup; it does not belong in source control.
export function seed(){return {version:1,balance:null,windows:structuredClone(defaultWindows),tasks:[]}}
