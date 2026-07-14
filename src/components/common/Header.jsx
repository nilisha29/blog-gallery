import {
  Button,
  Container,
  Group,
  Title,
} from "@mantine/core";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import useAuth from "../../hooks/useAuth";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
    <Container py="md">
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
              component={NavLink}
              to="/add-blog"
              variant="subtle"
            >
              Add Blog
            </Button>
          )}

          {!user ? (
            <Button
              component={NavLink}
              to="/login"
            >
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
    </Container>
  );
}

export default Header;