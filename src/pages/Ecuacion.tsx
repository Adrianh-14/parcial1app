import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import EcuacionProps from '../components/ecuacionCuadratica';


const Ecuacion: React.FC = () => {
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
            <IonTitle size="large">Ecuacion Cuadratica</IonTitle>
          </IonToolbar>
        </IonHeader>
        <EcuacionProps />
      </IonContent>
    </IonPage>
  );
};

export default  Ecuacion;