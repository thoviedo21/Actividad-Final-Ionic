import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Adrian.css';

const Adrian: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Adrian Medrano</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Adrian Medrano</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer name="Página de Adrian Medrano" />

        <h2>Juego de Adrian</h2>

      </IonContent>
    </IonPage>
  );
};

export default Adrian;

