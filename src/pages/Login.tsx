import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar, useIonRouter } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { supabase } from '../lib/supabaseClient';
import { logoGoogle } from 'ionicons/icons';

const Login: React.FC = () => {
  const navigation = useIonRouter();
  const doLogin =() =>{
    navigation.push('/app', 'forward', 'replace')
  }

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: '${window.location.origin}/app'
      }
    });
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

      <IonButton expand='full' onClick={signInWithGoogle}>
        <IonIcon icon={logoGoogle} />
        continue with google
      </IonButton>
                      
      </IonContent>
    </IonPage>
  );
};

export default Login;
