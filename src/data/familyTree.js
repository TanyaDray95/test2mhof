export const familyTreeData = {
  name: "Munyeniwa Chivoyo Maveneka",
  title: "THE ROOT",
  description: "Born in Buhera, buried in the hills of Mushandike — his five sons became the roots of a family that spans six generations and continues to grow.",
  children: [
    {
      name: "Gomba",
      description: "Eldest son from 1st wife Maivepi. Settled in Jaka, Sese in Chivi. Head of the Gomba line.",
      children: [
        { name: "John Gomba", description: "A respected elder known for his wisdom and great herd." },
        { name: "Saratiel Gomba", description: "A dedicated family man and farmer." }
      ]
    },
    {
      name: "Takawira",
      description: "Son of Kweku Mufondini. Also known as Musvuvugwa Chivhundura. Settled in Zimuto.",
      children: [
        { name: "Mazai Chivhunje", description: "First son of Takawira." },
        { name: "Cosmas Chapfuta", description: "Father to a lineage of respected educators." },
        { name: "John Takawira", description: "A renowned artist in the family." }
      ]
    },
    {
      name: "Nhariwa",
      description: "Son of VaZvihai. Born in Muzondo. Head of the Nhariwa branch.",
      children: [
        { name: "Severino Taruvinga", description: "A well-known teacher and farmer at Farm 39." },
        { name: "Edward Tazivei", description: "A diligent businessman and salesman." },
        { name: "John Nhariwa", description: "An energetic youth community leader." }
      ]
    },
    {
      name: "Chivandire",
      description: "Also known as Kuitika. A great hunter, fisherman, and mbira player.",
      children: [
        { name: "Emilio Muzira", description: "Teacher and organist with immense musical talent." },
        { name: "Linus Tsvakirai", description: "The faithful miller (mugaisi) of Gokomere." },
        { name: "John Chivandire", description: "A successful modern entrepreneur." }
      ]
    },
    {
      name: "Horeka",
      description: "Youngest son of VaZvihai running the Horeka line. Baptized in 1917.",
      children: [
        { name: "Celestino Goredema", description: "Worked diligently on Farm 39." },
        { name: "Michael Chezhara", description: "A skilled craftsman in Gweru." },
        { name: "John Horeka", description: "A pioneer in modern agriculture for the clan." }
      ]
    }
  ]
};

export const familyDataRegistry = [];

// Flatten tree for chatbot indexing
const flattenTree = (node, branch) => {
  familyDataRegistry.push({
    name: node.name,
    branch: branch || node.name,
    details: node.description || "A proud descendant of the Maveneka lineage.",
  });
  if (node.children) {
    node.children.forEach(child => flattenTree(child, branch || node.name));
  }
};

flattenTree(familyTreeData, "");
