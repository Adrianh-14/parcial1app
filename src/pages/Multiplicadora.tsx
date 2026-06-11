import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import TablaMultiplicarProps from '../components/tablaMultiplicarComponents';


const Multiplicadora: React.FC = () => {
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
            <IonTitle size="large">Multiplicadora</IonTitle>
          </IonToolbar>
        </IonHeader>
        <TablaMultiplicarProps />
      </IonContent>
    </IonPage>
  );
};

export default Multiplicadora;