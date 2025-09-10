// src/App.tsx
import React, { useEffect, useState } from 'react';
import { Redirect, Route } from 'react-router-dom';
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

/* Theme variables */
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

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          {/* Rutas públicas */}
          {!user && <Route path="/login" component={Login} exact />}
          {!user && <Route path="/register" component={Register} exact />}
          
          {/* Redirigir a login si no hay usuario */}
          {!user && <Redirect exact from="/" to="/login" />}

          {/* Rutas protegidas */}
          {user && <Route path="/home" component={Home} exact />}
          {user && <Route exact path="/emanuel"><Emanuel /></Route>}
          {user && <Route exact path="/maxi"><Maxi /></Route>}
          {user && <Route exact path="/adrian"><Adrian /></Route>}
          {user && <Route exact path="/vale"><Vale /></Route>}

          {/* Redirección por defecto */}
          {user && <Redirect exact from="/" to="/home" />}
        </IonRouterOutlet>

        {/* Tabs visibles solo si hay usuario logueado */}
        {user && (
          <IonTabs>
            <IonTabBar slot="bottom">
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
        )}
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
