import {
  Button,
  Group,
  Title,
} from "@mantine/core";
import { Link, NavLink } from "react-router-dom";
import { notifications } from "@mantine/notifications";

import useAuth from "../../hooks/useAuth";
import ContainerWrapper from "../shared/ContainerWrapper";

function Header({ onOpenAddBlog }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();

    notifications.show({
      title: "Success",
      message: "Logged out successfully.",
      color: "green",
      position: "top-right",
    });
  };

  return (
    <ContainerWrapper py="md">
      <Group justify="space-between">
        <Title
          component={Link}
          to="/blogs"
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Blog Gallery
        </Title>

        <Group>
          <Button
            component={NavLink}
            to="/blogs"
            variant="subtle"
          >
            Blogs
          </Button>

          {user && (
            <Button
              variant="subtle"
              onClick={onOpenAddBlog}
            >
              Add Blog
            </Button>
          )}

          {!user ? (
            <Button component={NavLink} to="/login">
              Login
            </Button>
          ) : (
            <Button
              color="red"
              onClick={handleLogout}
            >
              Logout
            </Button>
          )}
        </Group>
      </Group>
    </ContainerWrapper>
  );
}

export default Header;