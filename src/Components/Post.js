import React from "react";
import axios from "axios";

function Post() {
  const addUser = async () => {
    const userData = {
      name: "Mahesh",
      email: "mahesh@example.com",
    };

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        userData
      );

      console.log("User Created:", response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <button onClick={addUser}>
      Registered-Page    </button>
  );
}

export default Post;
