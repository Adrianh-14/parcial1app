import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import PresentacionProps from '../components/Presentacion';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <PresentacionProps />
      </IonContent>
    </IonPage>
  );
};

export default Home;
