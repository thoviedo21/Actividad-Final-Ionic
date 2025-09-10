import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Vale.css';

const Vale: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Vale Zarate</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Vale Zarate</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer name="Página de Vale Zarate" />

        <h2>Juego de Vale</h2>

      </IonContent>
    </IonPage>
  );
};

export default Vale;
