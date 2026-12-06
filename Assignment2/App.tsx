import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text, StyleSheet } from 'react-native';

import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const activeRoute = props.state.routes[props.state.index].name;

  return (
    <DrawerContentScrollView
      {...props}
      style={styles.drawer}
    >
      <Text style={styles.drawerTitle}>
        Pay Calculator
      </Text>

      <DrawerItem
        label="Main"
        focused={activeRoute === 'Main'}
        activeBackgroundColor="#76ABAE"
        activeTintColor="#303841"
        inactiveTintColor="#303841"
        onPress={() => {
          props.navigation.navigate('Main');
          props.navigation.closeDrawer();
        }}
      />

      <DrawerItem
        label="About"
        focused={activeRoute === 'About'}
        activeBackgroundColor="#76ABAE"
        activeTintColor="#303841"
        inactiveTintColor="#303841"
        onPress={() => {
          props.navigation.navigate('About');
          props.navigation.closeDrawer();
        }}
      />
    </DrawerContentScrollView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Main"
          drawerContent={(props) => (
            <CustomDrawerContent {...props} />
          )}
          screenOptions={{
            drawerType: 'slide',
            drawerStyle: {
              backgroundColor: '#EFE8DD',
              width: 260,
            },
            headerStyle: {
              backgroundColor: '#303841',
            },
            headerTintColor: '#FFFFFF',
            swipeEnabled: true,
          }}
        >
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Pay Calculator' }}
          />

          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
    backgroundColor: '#EFE8DD',
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#303841',
    padding: 20,
    marginBottom: 10,
  },
});