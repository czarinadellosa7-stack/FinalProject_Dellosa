import React from 'react';
import '../style_components/ShowTotal.css';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: string | number;
  totalCost: number;
}

interface ShowDetailsProps {
  onClose: () => void;
  items: ItemDetail[];
  totalCost: number;
}

const ShowDetails: React.FC<ShowDetailsProps> = ({ onClose, items, totalCost }) => {
  // Function to format numbers with commas and 2 decimals
  const formatPrice = (price: number) => {
    return price.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="overlay">
      <div className="popup">
        <button className="close-btn" onClick={onClose}>Exit ✕</button>

        <h2 className="popup-title">TOTAL COST FOR THE EVENT</h2>
        <div className="popup-total">${formatPrice(totalCost)}</div>

        <table className="popup-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx}>
                <td>{item.name}</td>
                <td>${formatPrice(item.unitCost)}</td>
                <td>{item.quantity}</td>
                <td>${formatPrice(item.totalCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShowDetails;
