import { Drawer, List, ListItem, ListItemText, ListItemButton, ListItemIcon } from "@mui/material";
import AddBoxIcon from '@mui/icons-material/AddBox';
import FeedIcon from '@mui/icons-material/Feed';
import { NavLink } from "react-router-dom";



export const MenuDrawer = ({ isOpenDrawer, setIsOpenDrawer }) => {
    const navbar = [
    {
      path: "/inventory",
      name: "Inventario de productos",
      icon: <FeedIcon />,
    },
    {
      path: "/addproduct",
      name: "Agregar producto",
      icon: <AddBoxIcon />,
    },
  ];

  return (
    <Drawer className="drawer"
      anchor="left"
      open={isOpenDrawer}
      onClose={() => setIsOpenDrawer(false)}
    >
      <List>
        {navbar.map(({ path, name, icon }) => (
          <ListItem key={path} disablePadding>
            <ListItemButton component={NavLink} to={path}>
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};
