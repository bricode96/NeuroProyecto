import './css/App.css'
import { Route, Routes, Navigate } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { TriajePreHospital } from './pages/TriajePreHospital'
import { ProtocoloAgudo } from './pages/ProtocoloAgudo'
import { UnidadIctus } from './pages/UnidadIctus'
import { PrevencioSecundaria } from './pages/PrevencioSecundaria'
import { CalculadoraClinica } from './pages/CalculadoraClinica'
import { Referencias } from './pages/Referencias'

export const Neuro = () => {
  return (
    <>
   <Routes>
    <Route path="/" element={<Navigate to="/panelcontrol" />} />
    <Route path="/panelcontrol" element={<Dashboard />} />
    <Route path="/triajehospitalario" element={<TriajePreHospital />} />
    <Route path="/protocoloagudo" element={<ProtocoloAgudo />} />
    <Route path="/unidadictus" element={<UnidadIctus />} />
    <Route path="/prevencionsecundaria" element={<PrevencioSecundaria />} />
    <Route path="/calculadoraclicnicas" element={<CalculadoraClinica />} />
    <Route path="/referencias" element={<Referencias />} />
   </Routes>
    </>
)
}
