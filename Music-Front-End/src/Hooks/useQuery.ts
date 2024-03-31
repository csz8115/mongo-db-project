/**
 * @hook useQuery
 * 
 * Fetches data from the API using axios and returns the data, 
 * loading state, success state, and error state
 * 
 * @param {string} path - The path to the API endpoint
 * @returns {object} state - The state of the hook
 */
import { useEffect, useState } from "react";
import axios from "axios";

type State = {
  data: any;
  isLoading: boolean;
  isSuccess: boolean;
  error: string;
};

const useQuery = (path: string) : State => {
  // State hook to store the data, loading state, success state, and error state
  const [state, setState] = useState<State>({
    data: null,
    isLoading: false,
    isSuccess: false,
    error: "",
  });

  // Sets initial state to loading
  useEffect(() => {
    setState((s) => ({
      ...s,
      isLoading: true,
    }));
    // Sets the base URL with the proxy
    axios.defaults.baseURL =
      "http://localhost:5050";
    axios
      .get(path)
      .then((res) => {
        // If the response is empty, throw an error
        if (!res.data || res.data.length == 0) {
          const emptyResponseError = new Error("Empty Response Body");
          emptyResponseError.message = "Empty Response Body";
          throw emptyResponseError;
        };
        // Set the state to the data and success
        setState((s) => ({
          ...s,
          data: res.data,
          isLoading: false,
          isSuccess: true,
        }));
      })
      // If there is an error, set the state to the error
      .catch((err) => {
        setState((s) => ({
          ...s,
          isLoading: false,
          isError: true,
          isSuccess: false,
          data: null,
          error: err.message,
        }));
      });
  }, []);
  // Return the state
  return state;
};
export default useQuery;
