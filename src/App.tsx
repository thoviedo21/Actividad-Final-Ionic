// src/App.tsx
import React, { useEffect, useState } from 'react';
import { Redirect, Route, Switch } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { ellipse, square, triangle } from 'ionicons/icons';

/* Páginas de tabs */
import Emanuel from './pages/Emanuel';
import Maxi from './pages/Maxi';
import Adrian from './pages/Adrian';
import Vale from './pages/Vale';

/* Páginas de autenticación */
import Login from './pages/Login';
import Register from './pages/Register';

/* Página CRUD */
import Home from './pages/Home';

/* Firebase Auth */
import { getAuth, onAuthStateChanged } from "firebase/auth";
import app from './firebaseConfig';
const auth = getAuth(app);

/* CSS de Ionic */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);

  // Escuchar cambios en la autenticación
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) {
    // Usuario no logueado: mostrar login/register
    return (
      <IonApp>
        <IonReactRouter>
          <IonRouterOutlet>
            <Route path="/login" component={Login} exact />
            <Route path="/register" component={Register} exact />
            <Redirect exact from="/" to="/login" />
          </IonRouterOutlet>
        </IonReactRouter>
      </IonApp>
    );
  }

  // Usuario logueado: mostrar tabs + rutas protegidas
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            {/* Página principal / CRUD */}
            <Route path="/home" component={Home} exact />

            {/* Páginas de estudiantes */}
            <Route exact path="/emanuel" component={Emanuel} />
            <Route exact path="/maxi" component={Maxi} />
            <Route exact path="/adrian" component={Adrian} />
            <Route exact path="/vale" component={Vale} />

            {/* Redirección por defecto */}
            <Redirect exact from="/" to="/home" />
          </IonRouterOutlet>

          {/* Tabs visibles solo si hay usuario logueado */}
          <IonTabBar slot="bottom">
            <IonTabButton tab="home" href="/home">
              <IonIcon icon={triangle} />
              <IonLabel>Home</IonLabel>
            </IonTabButton>

            <IonTabButton tab="emanuel" href="/emanuel">
              <IonIcon icon={triangle} />
              <IonLabel>Emanuel Montero</IonLabel>
            </IonTabButton>

            <IonTabButton tab="maxi" href="/maxi">
              <IonIcon icon={ellipse} />
              <IonLabel>Maxi Leguizamon</IonLabel>
            </IonTabButton>

            <IonTabButton tab="adrian" href="/adrian">
              <IonIcon icon={square} />
              <IonLabel>Adrian Medrano</IonLabel>
            </IonTabButton>

            <IonTabButton tab="vale" href="/vale">
              <IonIcon icon={triangle} />
              <IonLabel>Vale Zarate</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
