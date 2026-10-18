
import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';

const List = () => {
  const url = 'http://localhost:4000';
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all food items
  const fetchList = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${url}/api/food/list`
      );

      if (response.data.success) {
        setList(response.data.data);
      } else {
        console.error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching food list:', error);
    } finally {
      setLoading(false);
    }
  };

  // Remove food item
  const removeFood = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this food item?'
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.post(
        `${url}/api/food/remove`,
        { id }
      );

      if (response.data.success) {
        alert('Food item removed successfully!');
        setList((prevList) =>
          prevList.filter((item) => item._id !== id)
        );
      } else {
        alert(response.data.message || 'Unable to remove food item');
      }
    } catch (error) {
      console.error('Error removing food:', error);

      alert(
        error.response?.data?.message ||
        'Error removing food item'
      );
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Food Items List</p>

      {loading ? (
        <p>Loading food items...</p>
      ) : (
        <div className="list-table">
          <div className="list-table-format title">
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b>Action</b>
          </div>

          {list.length > 0 ? (
            list.map((item) => (
              <div
                key={item._id}
                className="list-table-format"
              >
                <img
                  src={`${url}/images/${item.image}`}
                  alt={item.name}
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />

                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>₹{item.price}</p>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => removeFood(item._id)}
                  aria-label={`Delete ${item.name}`}
                >
                  ×
                </button>
              </div>
            ))
          ) : (
            <p className="empty-message">
              No food items found.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default List;
