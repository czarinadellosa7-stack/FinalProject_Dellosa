import React, { useState } from 'react';
import StartingPage from './components/StartingPage';
import ConferenceSelection from './components/ConferenceSelection';
import AddOnsSelection from './components/AddOnsSelection';
import MealSelection from './components/MealSelection';
import ShowTotal from './components/ShowTotal';
import './App.css';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number | string;
  totalCost: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [showPopup, setShowPopup] = useState(false);

  const [productItems, setProductItems] = useState<ItemDetail[]>([]);
  const [addOnItems, setAddOnItems] = useState<ItemDetail[]>([]);
  const [mealItems, setMealItems] = useState<ItemDetail[]>([]);

  const items = [...productItems, ...addOnItems, ...mealItems];
  const total = items.reduce((acc, item) => acc + item.totalCost, 0);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <h2 className="navbar-title"> Conference Expense Planner</h2>
          <div className="navbar-right">
            <nav className="navbar-links">
              <a href="#venue">Venue</a>
              <a href="#addons">Add-ons</a>
              <a href="#meals">Meals</a>
            </nav>
            <button onClick={() => setShowPopup(true)} className="show-details-button">
              Show Details
            </button>
          </div>
        </div>
      </header>

      {page === 'landing' ? (
        <StartingPage onGetStarted={() => setPage('product')} />
      ) : (
        <>
          <section id="venue">
            <ConferenceSelection onSelectionChange={setProductItems} />
          </section>
          <section id="addons">
            <AddOnsSelection onSelectionChange={setAddOnItems} />
          </section>
          <section id="meals">
            <MealSelection onSelectionChange={setMealItems} />
          </section>
        </>
      )}

      {showPopup && (
        <ShowTotal onClose={() => setShowPopup(false)} items={items} totalCost={total} />
      )}
    </>
  );
};

export default App;
