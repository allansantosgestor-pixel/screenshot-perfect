import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import { getAdminState } from '@/lib/platform.functions';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { LockKeyhole, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
const AuthContext=createContext({admin:false,signedIn:false,ready:false,signOut:async()=>{}});
export const useAccess=()=>useContext(AuthContext);
export function AccessProvider({children}:{children:ReactNode}) {
 const [userId,setUserId]=useState('');const [ready,setReady]=useState(false);const query=useQueryClient();const router=useRouter();const check=useServerFn(getAdminState);
 const {data:admin=false}=useQuery({queryKey:['admin-access',userId],queryFn:()=>check(),enabled:!!userId,retry:false});
 useEffect(()=>{supabase.auth.getSession().then(({data})=>{setUserId(data.session?.user.id??'');setReady(true);});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;setUserId(session?.user.id??'');router.invalidate();if(event!=='SIGNED_OUT')query.invalidateQueries();});return()=>subscription.unsubscribe();},[query,router]);
 async function signOut(){await query.cancelQueries();query.clear();await supabase.auth.signOut();setUserId('');toast.success('Você saiu do modo administrativo.');}
 return <AuthContext.Provider value={{admin,signedIn:!!userId,ready,signOut}}>{children}</AuthContext.Provider>;
}
export function Login({open,onClose}:{open:boolean;onClose:()=>void}) {
 const [signup,setSignup]=useState(false);const [pending,setPending]=useState(false);const [message,setMessage]=useState('');const access=useAccess();
 return <Dialog open={open} onOpenChange={onClose}><DialogContent className="platform-modal auth-modal"><div className="auth-icon"><LockKeyhole size={24}/></div><DialogTitle>{access.signedIn?'Acesso administrativo':signup?'Criar conta de acesso':'Bem-vindo à Jornada ATIVA'}</DialogTitle><DialogDescription>{access.signedIn?'Sua conta está conectada, mas ainda precisa de autorização para administrar.':'Entre para cuidar do nosso ecossistema de inovação.'}</DialogDescription>{access.signedIn?<><p className="notice">Uma conta cadastrada não recebe permissão automaticamente. O responsável pela plataforma precisa autorizar seu e-mail.</p><button className="btn primary" onClick={()=>{access.signOut();onClose();}}>Sair da conta</button></>:<form onSubmit={async e=>{e.preventDefault();setPending(true);setMessage('');const data=new FormData(e.currentTarget);const email=String(data.get('email'));const password=String(data.get('password'));const response=signup?await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}}):await supabase.auth.signInWithPassword({email,password});setPending(false);if(response.error){setMessage(signup?'Não foi possível criar a conta. Verifique os dados ou tente outro e-mail.':'E-mail ou senha inválidos. Confira e tente novamente.');return;}if(signup){setMessage('Confira seu e-mail e confirme o cadastro. A permissão administrativa será concedida separadamente.');}else{onClose();toast.success('Conta conectada. Verificando sua permissão…');}}}><label>E-mail<input name="email" type="email" required placeholder="seu@email.com" autoComplete="email"/></label><label>Senha<input name="password" type="password" minLength={8} required placeholder="Sua senha" autoComplete={signup?'new-password':'current-password'}/></label>{message&&<p className="notice" role="status">{message}</p>}<button className="btn primary wide" disabled={pending}>{pending?'Aguarde…':signup?'Criar conta':'Entrar'}<ArrowRight size={17}/></button><button type="button" className="text-button" onClick={()=>{setSignup(!signup);setMessage('');}}>{signup?'Já tenho uma conta':'Primeiro acesso? Criar conta'}</button></form>}<p className="auth-foot">Acesso restrito aos administradores autorizados.</p></DialogContent></Dialog>;
}
