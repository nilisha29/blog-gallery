import { useState } from "react";
import {
  Button,
  Container,
  Paper,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { Navigate, useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import useAuth from "../hooks/useAuth";

import ContainerWrapper from "../components/shared/ContainerWrapper";

function Login() {
  const { user, login } = useAuth();

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (user) {
    return <Navigate to="/blogs" replace />;
  }


  const handleSubmit = (event) => {
  event.preventDefault();

  const success = login(username, password);

  if (success) {
    notifications.show({
      title: "Success",
      message: "Logged in successfully.",
      color: "green",
      position: "top-right",
    });

    navigate("/blogs");
  } else {
    notifications.show({
      title: "Login Failed",
      message: "Invalid username or password.",
      color: "red",
      position: "top-right",
    });
  }
};

  return (
    <ContainerWrapper size="xs">
      <Paper shadow="md" p="xl" radius="md" withBorder>
        <Title order={2} ta="center" mb="xl">
          Login
        </Title>

        <Text
          ta="center"
          c="dimmed"
          size="sm"
          mt={5}
          mb="xl"
         >
     Sign in to add blogs.

   </Text>
     <form onSubmit={handleSubmit}>
          <TextInput
            label="Username"
            value={username}
            onChange={(event) =>
              setUsername(event.currentTarget.value)
            }
            required
          />

          <PasswordInput
            mt="md"
            label="Password"
            value={password}
            onChange={(event) =>
              setPassword(event.currentTarget.value)
            }
            required
          />

          <Button
            type="submit"
            fullWidth
            mt="xl"
          >
            Login
          </Button>
        </form>
      </Paper>
    </ContainerWrapper>
  );
}

export default Login;