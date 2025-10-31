import React, { useEffect, useState } from 'react';
import '../style_components/MealSelection.css';

interface MealOption {
  id: number;
  name: string;
  price: number;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface MealSelectionProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const mealOptions: MealOption[] = [
  { id: 1, name: 'Breakfast', price: 50 },
  { id: 2, name: 'Lunch', price: 65 },
  { id: 3, name: 'Dinner', price: 70 },
  { id: 4, name: 'High Tea', price: 25 },
];

const MealSelection: React.FC<MealSelectionProps> = ({ onSelectionChange }) => {
  const [selectedMeals, setSelectedMeals] = useState<{ [key: string]: boolean }>({});
  const [numPeople, setNumPeople] = useState<string>('30');

  const formatPrice = (price: number) => {
    return price.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleCheckboxChange = (mealName: string) => {
    setSelectedMeals((prev) => ({
      ...prev,
      [mealName]: !prev[mealName],
    }));
  };

  const handlePeopleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setNumPeople(value);
    }
  };

  const numericPeople = parseInt(numPeople) || 0;

  useEffect(() => {
    const selectedItems: ItemDetail[] = mealOptions
      .filter(meal => selectedMeals[meal.name])
      .map(meal => ({
        name: meal.name,
        unitCost: meal.price,
        quantity: numericPeople,
        totalCost: meal.price * numericPeople,
      }));

    onSelectionChange(selectedItems);
  }, [selectedMeals, numericPeople, onSelectionChange]);

  const totalCost = mealOptions.reduce((total, meal) => {
    return selectedMeals[meal.name] ? total + meal.price * numericPeople : total;
  }, 0);

  return (
    <div className="meal-container">
      <h2 className="meal-title">Meals Selection</h2>

      <div className="people-select">
        <label htmlFor="people">Number of People:</label>
        <input
          id="people"
          type="number"
          inputMode="numeric"
          value={numPeople}
          onChange={handlePeopleChange}
        />
      </div>

      {/* Updated meal options grid */}
      <div className="meal-grid">
        {mealOptions.map((meal) => (
          <div
            key={meal.id}
            className={`meal-card ${selectedMeals[meal.name] ? 'selected' : ''}`}
            onClick={() => handleCheckboxChange(meal.name)}
          >
            <div className="meal-info">
              <h3>{meal.name}</h3>
              <p>${formatPrice(meal.price)}</p>
            </div>

            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                id={meal.name}
                checked={!!selectedMeals[meal.name]}
                onChange={() => handleCheckboxChange(meal.name)}
              />
              <span className="checkmark"></span>
            </div>
          </div>
        ))}
      </div>

      <div className="total-cost">
        Total Cost: ${formatPrice(totalCost)}
      </div>
    </div>
  );
};

export default MealSelection;
