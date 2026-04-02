export const FAMILIES = [
  { id: "gomba", name: "Gomba", ancestor: "Gomba", generation: "2nd Generation", color: "#8B3A2A", members: 47 },
  { id: "takawira", name: "Takawira", ancestor: "Musvuvugwa Chivhundura", generation: "2nd Generation", color: "#4A6741", members: 62 },
  { id: "nhariwa", name: "Nhariwa", ancestor: "Johannes Chikanda", generation: "2nd Generation", color: "#2C5F7A", members: 58 },
  { id: "chivandire", name: "Chivandire", ancestor: "Kuitika Chivandire", generation: "2nd Generation", color: "#7A4E2D", members: 94 },
  { id: "horeka", name: "Horeka", ancestor: "Joseph Horeka", generation: "2nd Generation", color: "#5C4033", members: 31 },
];

import { gombaMembers } from "./gomba/members";
import { takawiraMembers } from "./takawira/members";
import { nhariwaMembers } from "./nhariwa/members";
import { chivandireMembers } from "./chivandire/members";
import { horekaMembers } from "./horeka/members";

export const TREE_MEMBERS = {
  gomba: gombaMembers,
  takawira: takawiraMembers,
  nhariwa: nhariwaMembers,
  chivandire: chivandireMembers,
  horeka: horekaMembers,
};
