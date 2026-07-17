import React from "react";
import { useReducer } from "react";

const pricePerPiece = 250;
const gstRate = 18;

const initialValue = {
  count: 0,
  total: 0,
  gst: 0,
  finalAmount: 0,
};
function reducer(state, action) {
  if (action.type === "Add_Item") {
    return {
      ...state,
      count: state.count + 1,
    };
  } else if (action.type === "Remove_Item") {
    return {
      ...state,
      count: state.count > 0 ? state.count - 1 : 0,
    };
  } else if (action.type === "Change_Count") {
    return {
      ...state,
      count: Number(action.payload),
    };
  } else if (action.type === "Total_Amount") {
    return {
      ...state,
      total: state.count * pricePerPiece,
    };
  } else if (action.type === "Gst_Amount") {
    return {
      ...state,
      gst: (state.total * gstRate) / 100,
    };
  } else if (action.type === "Final_Amount") {
    return {
      ...state,
      finalAmount: state.total + state.gst,
    };
  } else {
    return state;
  }
}
export default function PriceApp() {
  const [state, dispatch] = useReducer(reducer, initialValue);

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-header bg-primary text-white text-center rounded-top-4 py-3">
                <h2 className="mb-0">🛒 Price Calculator</h2>
              </div>

              <div className="card-body p-4">
                <div className="mb-4">
                  <label className="form-label fw-bold">Number of Items</label>

                  <input
                    type="number"
                    className="form-control form-control-lg"
                    value={state.count}
                    onChange={(e) =>
                      dispatch({
                        type: "Change_Count",
                        payload: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="row text-center g-3 mb-4">
                  <div className="col-6">
                    <div className="card bg-light shadow-sm">
                      <div className="card-body">
                        <h6 className="text-secondary">Items</h6>
                        <h3 className="text-primary">{state.count}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="card bg-light shadow-sm">
                      <div className="card-body">
                        <h6 className="text-secondary">Total</h6>
                        <h3 className="text-success">₹{state.total}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="card bg-light shadow-sm">
                      <div className="card-body">
                        <h6 className="text-secondary">GST (18%)</h6>
                        <h3 className="text-warning">₹{state.gst}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="card bg-dark text-white shadow-sm">
                      <div className="card-body">
                        <h6>Final Amount</h6>
                        <h3>₹{state.finalAmount}</h3>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button
                    className="btn btn-success btn-lg"
                    onClick={() => dispatch({ type: "Add_Item" })}
                  >
                    ➕ Add Item
                  </button>

                  <button
                    className="btn btn-danger btn-lg"
                    onClick={() => dispatch({ type: "Remove_Item" })}
                  >
                    ➖ Remove Item
                  </button>

                  <button
                    className="btn btn-warning btn-lg"
                    onClick={() => dispatch({ type: "Total_Amount" })}
                  >
                    💰 Calculate Total
                  </button>

                  <button
                    className="btn btn-info btn-lg text-white"
                    onClick={() => dispatch({ type: "Gst_Amount" })}
                  >
                    🧾 Calculate GST
                  </button>

                  <button
                    className="btn btn-dark btn-lg"
                    onClick={() => dispatch({ type: "Final_Amount" })}
                  >
                    ✅ Final Amount
                  </button>
                </div>
              </div>

              <div className="card-footer text-center text-muted">
                Price per Piece :
                <span className="badge bg-success ms-2 fs-6">
                  ₹{pricePerPiece}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
