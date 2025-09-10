import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Emanuel.css';

const Emanuel: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Emanuel Montero</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Emanuel Montero</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer name="Página de Emanuel Montero" />

        <h2>Juego de Emanuel</h2>

      </IonContent>
    </IonPage>
  );
};

export default Emanuel;

