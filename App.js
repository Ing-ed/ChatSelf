
import React, {useEffect} from 'react';
import { ContProvider } from './Context/Contexto';
import { Root } from './Root';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function App() {
  useEffect(() => {
    async function prepareApp() {
      try {
        // Aquí puedes precargar fuentes, verificar sesiones o cargar datos iniciales si lo necesitas
        // await cargaDeDatos();
      } catch (e) {
        console.warn(e);
      } finally {
        // 2. Ocultamos el splash screen una vez que la app está lista para mostrarse
        await SplashScreen.hideAsync();
      }
    }

    prepareApp();
  }, []);
  // let {modal} = useContext(Contexto)
  return (
    <ContProvider>
      <Root/>
   </ContProvider>
  );
}

