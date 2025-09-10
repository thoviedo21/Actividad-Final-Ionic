import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Maxi.css';

const Maxi: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Maxi Leguizamon</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Maxi Leguizamon</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer name="Página de Maxi Leguizamon" />

        <h2>Juego de Maxi</h2>

      </IonContent>
    </IonPage>
  );
};

export default Maxi;

