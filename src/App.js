import { useEffect, useState } from "react";
import axios from "axios";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const fetchEquipment = async () => {
    const res = await axios.get("http://localhost:5000/api/equipment");
    setEquipment(res.data);
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Equipment Tracker</h2>
      <EquipmentForm
        fetchEquipment={fetchEquipment}
        editingItem={editingItem}
        setEditingItem={setEditingItem}
      />
      <EquipmentTable
        equipment={equipment}
        fetchEquipment={fetchEquipment}
        setEditingItem={setEditingItem}
      />
    </div>
  );
}

export default App;
