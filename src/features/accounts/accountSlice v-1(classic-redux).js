const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};
export default function accountReducer(state = initialStateAccount, action) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.payload };
    case "account/requestLoan": {
      if (state.loan > 0) return state;
      // LATER
      return {
        ...state,
        loan: action.payload.loan,
        loanPurpose: action.payload.loanPurpose,
        balance: state.balance + action.payload.loan,
      };
    }
    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    case "account/loading":
      return {
        ...state,
        isLoading: true,
      };

    default: {
      return state;
    }
  }
}
export function deposit(amount, currency) {
  if (currency === "USD")
    return {
      type: "account/deposit",
      payload: amount,
      isLoading: false,
    };

  return async function (dispatch, getState) {
    // API CALL

    const to = "USD";
    const from = currency;
    dispatch({ type: "account/loading" });
    fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`)
      .then((resp) => resp.json())
      .then((data) => {
        const convertedAmount = (amount * data.rates[to]).toFixed(2);
        dispatch({ type: "account/deposit", payload: convertedAmount });
      });
  };
}

export function withdraw(amount) {
  return {
    type: "account/withdraw",
    payload: amount,
  };
}
export function requestLoan(amount, loanPurpose) {
  return {
    type: "account/requestLoan",
    payload: { loan: amount, loanPurpose: loanPurpose },
  };
}

export function payLoan() {
  return {
    type: "account/payLoan",
  };
}
