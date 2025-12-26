import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Package, TrendingUp, TrendingDown, AlertCircle, Box, Activity, 
  Users, Warehouse, ChevronRight, Search, User, Home, FileText,
  Settings, PlusCircle, ArrowUpCircle, ArrowDownCircle, Scale,
  Download, Upload, Database, Info, Lock, LogOut, Eye, EyeOff,
  Edit2, Trash2, Save, X, CheckCircle, Building2, Shield,
  Menu, X as CloseIcon
} from 'lucide-react';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, username: 'admin', password: 'admin123', nombre: 'Administrator', rol: 'Administrador', fechaCreacion: '2025-01-01' }
  ]);
  const [currentView, setCurrentView] = useState('bienvenida');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productos, setProductos] = useState([
    { id: 1, inventario: 'INV-001', caracteristicas: 'Computadora Desktop HP', marca: 'HP', modelo: 'ProDesk 400 G7', serie: 'SN123456', estado: 'Activo', color: 'Negro', observaciones: 'Asignado a dirección' },
    { id: 2, inventario: 'INV-002', caracteristicas: 'Impresora Multifuncional', marca: 'Canon', modelo: 'ImageClass MF445dw', serie: 'SN789012', estado: 'Activo', color: 'Negro', observaciones: '' },
    { id: 3, inventario: 'INV-003', caracteristicas: 'Silla Ergonómica', marca: 'Steelcase', modelo: 'Series 1', serie: 'SN345678', estado: 'Activo', color: 'Negro', observaciones: '' },
    { id: 4, inventario: 'INV-004', caracteristicas: 'Monitor LED 24"', marca: 'Dell', modelo: 'P2422H', serie: 'SN901234', estado: 'Mantenimiento', color: 'Negro', observaciones: 'Requiere revisión' },
    { id: 5, inventario: 'INV-005', caracteristicas: 'Escritorio Ejecutivo', marca: 'Oficina Plus', modelo: 'EXE-200', serie: 'SN567890', estado: 'Activo', color: 'Negro', observaciones: '' },
  ]);
  const [stats, setStats] = useState({
    entradas: 245,
    salidas: 200,
    totalProductos: 156,
    alertasStock: 8,
    stockObsoleto: 3,
    tasaRotacion: 85,
    precision: 98,
    pedidosPerfectos: 94,
    ocupacionAlmacen: 72
  });

  // Cerrar sidebar cuando cambia la vista en móvil
  useEffect(() => {
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  }, [currentView]);

  // Pantalla de bienvenida principal
  if (currentView === 'bienvenida') {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(135deg, #8B0000 0%, #5a0000 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontFamily: '"Montserrat", sans-serif',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          background: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
        }}></div>
        
        <div style={{
          textAlign: 'center',
          animation: 'fadeInUp 1s ease-out',
          zIndex: 1,
          padding: '20px',
          maxWidth: '600px',
          width: '100%'
        }}>
          <div style={{
            marginBottom: '30px',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
            }}>
              <Building2 size={60} color="#8B0000" />
            </div>
          </div>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '700',
            marginBottom: '20px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            lineHeight: '1.2'
          }}>
            Sistema de Control de Inventario
          </h1>
          
          <p style={{
            fontSize: 'clamp(18px, 3vw, 24px)',
            marginBottom: '10px',
            fontWeight: '300',
            color: '#C5A047'
          }}>
            Gobierno Municipal
          </p>
          
          <p style={{
            fontSize: 'clamp(14px, 2vw, 18px)',
            marginBottom: '50px',
            opacity: 0.9
          }}>
            [Nombre del Municipio]
          </p>

          <button
            onClick={() => setCurrentView('login')}
            style={{
              padding: 'clamp(15px, 3vw, 18px) clamp(40px, 8vw, 60px)',
              fontSize: 'clamp(16px, 2.5vw, 20px)',
              fontWeight: '600',
              background: '#C5A047',
              color: '#8B0000',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(197,160,71,0.4)',
              transition: 'all 0.3s ease',
              animation: 'bounce 2s ease-in-out infinite'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 10px 30px rgba(197,160,71,0.6)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 6px 20px rgba(197,160,71,0.4)';
            }}
          >
            ENTRAR AL SISTEMA
          </button>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '30px',
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <Shield size={40} style={{ opacity: 0.8, animation: 'float 3s ease-in-out infinite' }} />
          <Scale size={35} style={{ opacity: 0.8, animation: 'float 3s ease-in-out infinite 0.5s' }} />
        </div>

        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}</style>
      </div>
    );
  }

  // Si no está autenticado, mostrar login
  if (!isAuthenticated) {
    return <LoginView 
      users={users} 
      setUsers={setUsers}
      onLogin={(user) => {
        setIsAuthenticated(true);
        setCurrentUser(user);
        setCurrentView('inicio');
      }}
      onBack={() => setCurrentView('bienvenida')}
    />;
  }

  // Dashboard principal
  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      fontFamily: '"Montserrat", sans-serif',
      background: '#F5F5F5'
    }}>
      {/* Overlay para móvil */}
      {sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
            display: window.innerWidth <= 768 ? 'block' : 'none'
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        currentUser={currentUser}
        onLogout={() => {
          setIsAuthenticated(false);
          setCurrentUser(null);
          setCurrentView('bienvenida');
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Navbar 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          currentUser={currentUser}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        <div style={{ flex: 1, overflow: 'auto', padding: '20px' }}>
          {currentView === 'inicio' && <InicioView stats={stats} />}
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'productos' && <ProductosView productos={productos} />}
          {currentView === 'agregar' && <AgregarProductoView />}
          {currentView === 'movimientos' && <MovimientosView />}
          {currentView === 'reportes' && <ReportesView />}
          {currentView === 'configuracion' && <ConfiguracionView users={users} setUsers={setUsers} currentUser={currentUser} />}
        </div>
      </div>
    </div>
  );
};

// Componente de Login
const LoginView = ({ users, setUsers, onLogin, onBack }) => {
  const [showRegister, setShowRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #8B0000 0%, #5a0000 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Montserrat", sans-serif',
      position: 'relative',
      overflow: 'auto',
      padding: '20px'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.1,
        background: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
      }}></div>

      {/* Botón de regreso */}
      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'rgba(255,255,255,0.2)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          padding: '10px 15px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: '600',
          backdropFilter: 'blur(10px)'
        }}
      >
        ← Volver
      </button>

      {showRegister ? (
        <RegisterView 
          users={users}
          setUsers={setUsers}
          onCancel={() => setShowRegister(false)}
          onSuccess={(user) => {
            setShowRegister(false);
            onLogin(user);
          }}
        />
      ) : (
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: 'clamp(30px, 5vw, 50px)',
          width: '100%',
          maxWidth: '450px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          animation: 'fadeInUp 0.6s ease-out',
          zIndex: 1
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '40px'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #8B0000, #C5A047)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              boxShadow: '0 6px 20px rgba(139,0,0,0.3)'
            }}>
              <Shield size={45} color="white" />
            </div>
            <h2 style={{
              fontSize: 'clamp(24px, 4vw, 28px)',
              fontWeight: '700',
              color: '#8B0000',
              margin: '0 0 10px'
            }}>
              Iniciar Sesión
            </h2>
            <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
              Sistema de Control de Inventario Municipal
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333'
              }}>
                Usuario
              </label>
              <div style={{ position: 'relative' }}>
                <User size={20} style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  placeholder="Ingrese su usuario"
                  style={{
                    width: '100%',
                    padding: '14px 14px 14px 45px',
                    border: '2px solid #e9ecef',
                    borderRadius: '10px',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#8B0000'}
                  onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#333'
              }}>
                Contraseña
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Ingrese su contraseña"
                  style={{
                    width: '100%',
                    padding: '14px 45px 14px 45px',
                    border: '2px solid #e9ecef',
                    borderRadius: '10px',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#8B0000'}
                  onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                  required
                />
                <div
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#666'
                  }}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              </div>
            </div>

            {error && (
              <div style={{
                background: '#f8d7da',
                border: '1px solid #f5c6cb',
                color: '#721c24',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #8B0000, #C5A047)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginBottom: '15px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(139,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Ingresar
            </button>
          </form>

          <div style={{
            textAlign: 'center',
            paddingTop: '20px',
            borderTop: '1px solid #e9ecef'
          }}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
              ¿No tienes cuenta?
            </p>
            <button
              onClick={() => setShowRegister(true)}
              style={{
                background: 'transparent',
                color: '#8B0000',
                border: '2px solid #8B0000',
                padding: '12px 30px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#8B0000';
                e.target.style.color = 'white';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#8B0000';
              }}
            >
              Registrarse
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// Componente de Registro (mantenemos el mismo pero con mejoras responsive)
const RegisterView = ({ users, setUsers, onCancel, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [authUsername, setAuthUsername] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('Usuario');
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [error, setError] = useState('');

  const handleVerification = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === authUsername && u.password === authPassword);
    if (user) {
      setStep(2);
      setError('');
    } else {
      setError('Usuario o contraseña incorrectos. Necesita autorización de un usuario existente.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (users.find(u => u.username === newUsername)) {
      setError('Este nombre de usuario ya existe');
      return;
    }

    const newUser = {
      id: users.length + 1,
      username: newUsername,
      password: newPassword,
      nombre: nombre,
      rol: rol,
      fechaCreacion: new Date().toISOString().split('T')[0]
    };

    setUsers([...users, newUser]);
    onSuccess(newUser);
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: 'clamp(30px, 5vw, 50px)',
      width: '100%',
      maxWidth: '500px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      animation: 'fadeInUp 0.6s ease-out',
      zIndex: 1
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #C5A047, #8B0000)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 6px 20px rgba(197,160,71,0.3)'
        }}>
          <Users size={45} color="white" />
        </div>
        <h2 style={{
          fontSize: 'clamp(24px, 4vw, 28px)',
          fontWeight: '700',
          color: '#8B0000',
          margin: '0 0 10px'
        }}>
          {step === 1 ? 'Verificación Requerida' : 'Crear Nueva Cuenta'}
        </h2>
        <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
          {step === 1 ? 'Necesitas autorización de un usuario existente' : 'Completa tus datos de registro'}
        </p>
      </div>

      {step === 1 ? (
        <form onSubmit={handleVerification}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Usuario Autorizado</label>
            <div style={{ position: 'relative' }}>
              <User size={20} style={iconStyle} />
              <input
                type="text"
                value={authUsername}
                onChange={(e) => {
                  setAuthUsername(e.target.value);
                  setError('');
                }}
                placeholder="Usuario existente"
                style={inputStyle}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={labelStyle}>Contraseña</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={iconStyle} />
              <input
                type={showAuthPassword ? 'text' : 'password'}
                value={authPassword}
                onChange={(e) => {
                  setAuthPassword(e.target.value);
                  setError('');
                }}
                placeholder="Contraseña del usuario"
                style={{...inputStyle, paddingRight: '45px'}}
                required
              />
              <div
                onClick={() => setShowAuthPassword(!showAuthPassword)}
                style={eyeIconStyle}
              >
                {showAuthPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>
          </div>

          {error && (
            <div style={errorBoxStyle}>
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', flexDirection: window.innerWidth <= 480 ? 'column' : 'row' }}>
            <button type="submit" style={primaryButtonStyle}>
              Verificar
            </button>
            <button
              type="button"
              onClick={onCancel}
              style={secondaryButtonStyle}
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Nombre Completo *</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre completo"
              style={inputStyle}
              required
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Nombre de Usuario *</label>
            <div style={{ position: 'relative' }}>
              <User size={20} style={iconStyle} />
              <input
                type="text"
                value={newUsername}
                onChange={(e) => {
                  setNewUsername(e.target.value);
                  setError('');
                }}
                placeholder="Usuario único"
                style={inputStyle}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Contraseña *</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={iconStyle} />
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Contraseña segura"
                style={{...inputStyle, paddingRight: '45px'}}
                required
              />
              <div
                onClick={() => setShowNewPassword(!showNewPassword)}
                style={eyeIconStyle}
              >
                {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={labelStyle}>Rol</label>
            <select
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              style={inputStyle}
            >
              <option value="Usuario">Usuario</option>
              <option value="Administrador">Administrador</option>
              <option value="Supervisor">Supervisor</option>
            </select>
          </div>

          {error && (
            <div style={errorBoxStyle}>
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', flexDirection: window.innerWidth <= 480 ? 'column' : 'row' }}>
            <button type="submit" style={primaryButtonStyle}>
              Crear Cuenta
            </button>
            <button
              type="button"
              onClick={onCancel}
              style={secondaryButtonStyle}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

// Componente Sidebar mejorado para responsive
const Sidebar = ({ currentView, setCurrentView, currentUser, onLogout, isOpen, onClose }) => {
  const menuItems = [
    { icon: Home, label: 'Inicio', view: 'inicio' },
    { icon: Package, label: 'Productos', view: 'productos' },
    { icon: PlusCircle, label: 'Agregar Producto', view: 'agregar' },
    { icon: Activity, label: 'Movimientos', view: 'movimientos' },
    { icon: FileText, label: 'Reportes', view: 'reportes' },
    { icon: Settings, label: 'Configuración', view: 'configuracion' }
  ];

  const sidebarStyle = {
    width: '280px',
    background: 'linear-gradient(180deg, #8B0000 0%, #6a0000 100%)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
    position: window.innerWidth <= 768 ? 'fixed' : 'relative',
    left: window.innerWidth <= 768 ? (isOpen ? 0 : '-280px') : 0,
    top: 0,
    bottom: 0,
    zIndex: 999,
    transition: 'left 0.3s ease'
  };

  return (
    <div style={sidebarStyle}>
      {/* Header móvil */}
      {window.innerWidth <= 768 && (
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>
            Menú
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            <CloseIcon size={24} />
          </button>
        </div>
      )}

      <div style={{
        padding: window.innerWidth <= 768 ? '20px' : '30px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        textAlign: 'center'
      }}>
        <div style={{
          width: window.innerWidth <= 768 ? '50px' : '60px',
          height: window.innerWidth <= 768 ? '50px' : '60px',
          background: 'white',
          borderRadius: window.innerWidth <= 768 ? '10px' : '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 15px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          <Building2 size={window.innerWidth <= 768 ? 25 : 35} color="#8B0000" />
        </div>
        <h2 style={{ fontSize: window.innerWidth <= 768 ? '14px' : '16px', fontWeight: '600', margin: 0 }}>
          SISTEMA C4
        </h2>
        <p style={{ fontSize: window.innerWidth <= 768 ? '10px' : '11px', opacity: 0.8, margin: '5px 0 0' }}>
          Control de Inventario
        </p>
      </div>

      <nav style={{ flex: 1, padding: '20px 0' }}>
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              onClick={() => {
                setCurrentView(item.view);
                if (window.innerWidth <= 768) {
                  onClose();
                }
              }}
              style={{
                padding: window.innerWidth <= 768 ? '12px 20px' : '15px 25px',
                margin: '5px 15px',
                cursor: 'pointer',
                borderRadius: '12px',
                background: currentView === item.view ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: window.innerWidth <= 768 ? '13px' : '14px',
                fontWeight: currentView === item.view ? '600' : '400'
              }}
              onMouseOver={(e) => {
                if (currentView !== item.view) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.transform = 'translateX(5px)';
                }
              }}
              onMouseOut={(e) => {
                if (currentView !== item.view) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateX(0)';
                }
              }}
            >
              <Icon size={window.innerWidth <= 768 ? 18 : 20} />
              {item.label}
            </div>
          );
        })}
      </nav>

      {/* User info y logout */}
      <div style={{
        padding: '20px',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '15px',
          padding: '10px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '10px'
        }}>
          <div style={{
            width: window.innerWidth <= 768 ? '35px' : '40px',
            height: window.innerWidth <= 768 ? '35px' : '40px',
            background: '#C5A047',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={window.innerWidth <= 768 ? 16 : 20} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ 
              margin: 0, 
              fontSize: window.innerWidth <= 768 ? '12px' : '14px', 
              fontWeight: '600',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {currentUser?.nombre || 'Usuario'}
            </p>
            <p style={{ 
              margin: 0, 
              fontSize: window.innerWidth <= 768 ? '10px' : '11px', 
              opacity: 0.8,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {currentUser?.rol || 'Usuario'}
            </p>
          </div>
        </div>
        
        <button
          onClick={onLogout}
          style={{
            width: '100%',
            padding: window.innerWidth <= 768 ? '10px' : '12px',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '8px',
            fontSize: window.innerWidth <= 768 ? '12px' : '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.1)';
          }}
        >
          <LogOut size={window.innerWidth <= 768 ? 16 : 18} />
          Cerrar Sesión
        </button>

        <div style={{
          marginTop: '15px',
          fontSize: window.innerWidth <= 768 ? '10px' : '11px',
          textAlign: 'center',
          opacity: 0.7
        }}>
          <p style={{ margin: 0 }}>Versión 1.0</p>
          <p style={{ margin: '5px 0 0', color: '#C5A047' }}>© 2025 Gobierno Municipal de Chimalhuacán</p>
        </div>
      </div>
    </div>
  );
};

// Componente Navbar mejorado para responsive
const Navbar = ({ searchTerm, setSearchTerm, currentUser, onMenuToggle }) => (
  <div style={{
    background: 'white',
    padding: window.innerWidth <= 768 ? '12px 20px' : '15px 30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    borderBottom: '3px solid #C5A047',
    gap: '15px',
    flexWrap: 'wrap'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
      {/* Botón menú móvil */}
      {window.innerWidth <= 768 && (
        <button
          onClick={onMenuToggle}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Menu size={24} color="#8B0000" />
        </button>
      )}
      
      <h1 style={{
        fontSize: window.innerWidth <= 768 ? '20px' : '24px',
        fontWeight: '700',
        color: '#8B0000',
        margin: 0,
        whiteSpace: 'nowrap'
      }}>
        C4 Chimalhuacán
      </h1>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        background: '#F5F5F5',
        padding: window.innerWidth <= 768 ? '8px 15px' : '10px 20px',
        borderRadius: '25px',
        flex: window.innerWidth <= 768 ? 1 : 'none',
        width: window.innerWidth <= 768 ? 'auto' : '400px',
        minWidth: window.innerWidth <= 768 ? '150px' : 'auto'
      }}>
        <Search size={window.innerWidth <= 768 ? 18 : 20} color="#666" />
        <input
          type="text"
          placeholder="Buscar productos, movimientos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            border: 'none',
            background: 'transparent',
            marginLeft: '10px',
            outline: 'none',
            width: '100%',
            fontSize: window.innerWidth <= 768 ? '13px' : '14px'
          }}
        />
      </div>
    </div>
    
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: window.innerWidth <= 768 ? '15px' : '20px',
      flexWrap: 'wrap'
    }}>
      <div style={{ 
        fontSize: window.innerWidth <= 768 ? '12px' : '14px', 
        color: '#666',
        whiteSpace: 'nowrap'
      }}>
        {new Date().toLocaleDateString('es-MX', { 
          weekday: window.innerWidth <= 768 ? 'short' : 'long', 
          year: 'numeric', 
          month: window.innerWidth <= 768 ? 'short' : 'long', 
          day: 'numeric' 
        })}
      </div>
      <div style={{
        width: window.innerWidth <= 768 ? '35px' : '40px',
        height: window.innerWidth <= 768 ? '35px' : '40px',
        background: 'linear-gradient(135deg, #8B0000, #C5A047)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'transform 0.3s ease',
        flexShrink: 0
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      title={currentUser?.nombre}
      >
        <User size={window.innerWidth <= 768 ? 18 : 20} color="white" />
      </div>
    </div>
  </div>
);

// Vista de Inicio con KPIs 
const InicioView = ({ stats }) => {
  return (
    <div>
      <h2 style={{ 
        fontSize: 'clamp(24px, 4vw, 28px)', 
        fontWeight: '700', 
        color: '#8B0000', 
        marginBottom: '30px' 
      }}>
        Dashboard de Indicadores
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px',
      }}>
        <KPICard
          icon={<TrendingUp size={40} />}
          title="Entradas"
          value={`${(stats.entradas)}`}
          color="#28a745"
          trend="+5.2%"
        />
        <KPICard
          icon={<TrendingDown size={40} />}
          title="Salidas"
          value={`${(stats.salidas)}`}
          color="#a72828ff"
          trend="-4.2%"
        />
        <KPICard
          icon={<Package size={40} />}
          title="Total Productos"
          value={stats.totalProductos}
          color="#007bff"
          trend="+12"
        />
        <KPICard
          icon={<AlertCircle size={40} />}
          title="Alertas de Stock"
          value={stats.alertasStock}
          color="#ffc107"
          trend="-2"
        />
        <KPICard
          icon={<Box size={40} />}
          title="Stock Obsoleto"
          value={stats.stockObsoleto}
          color="#dc3545"
          trend="0"
        />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <ChartCard title="Tasa de Rotación" icon={<Activity size={24} />}>
          <GaugeChart value={stats.tasaRotacion} label="85% Rotación" />
        </ChartCard>

        <ChartCard title="Clasificación ABC" icon={<BarChart3 size={24} />}>
          <PieChart data={[
            { label: 'Clase A', value: 65, color: '#28a745' },
            { label: 'Clase B', value: 25, color: '#ffc107' },
            { label: 'Clase C', value: 10, color: '#dc3545' }
          ]} />
        </ChartCard>

        <ChartCard title="Entradas vs Salidas" icon={<TrendingUp size={24} />}>
          <LineChart />
        </ChartCard>
      </div>

      <h3 style={{ 
        fontSize: 'clamp(20px, 3vw, 22px)', 
        fontWeight: '600', 
        color: '#8B0000', 
        marginBottom: '20px', 
        marginTop: '40px' 
      }}>
        Eficiencia Operacional
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        <KPICard
          icon={<CheckCircle size={40} />}
          title="Precisión Inventario"
          value={`${stats.precision}%`}
          color="#17a2b8"
          trend="+1.2%"
        />
        <KPICard
          icon={<CheckCircle size={40} />}
          title="Pedidos Perfectos"
          value={`${stats.pedidosPerfectos}%`}
          color="#28a745"
          trend="+2.5%"
        />
        <KPICard
          icon={<Warehouse size={40} />}
          title="Ocupación Almacén"
          value={`${stats.ocupacionAlmacen}%`}
          color="#6f42c1"
          trend="+8%"
        />
      </div>

      <div style={{
        marginTop: '40px',
        background: '#fff3cd',
        border: '1px solid #ffc107',
        borderRadius: '12px',
        padding: '20px'
      }}>
        <h4 style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          color: '#856404',
          marginBottom: '15px',
          fontSize: '18px',
          fontWeight: '600'
        }}>
          <AlertCircle size={24} />
          Alertas Críticas
        </h4>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#856404' }}>
          <li>8 productos por debajo del stock mínimo</li>
          <li>2 órdenes de compra atrasadas</li>
          <li>5 despachos urgentes programados para hoy</li>
        </ul>
      </div>
    </div>
  );
};

// KPICard mejorado para responsive
const KPICard = ({ icon, title, value, color, trend }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: window.innerWidth <= 480 ? '20px' : '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: `2px solid ${color}20`,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    minHeight: '120px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
  }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ color: color }}>{icon}</div>
      <span style={{
        fontSize: '12px',
        fontWeight: '600',
        color: trend.startsWith('+') ? '#28a745' : trend.startsWith('-') ? '#dc3545' : '#6c757d',
        background: trend.startsWith('+') ? '#d4edda' : trend.startsWith('-') ? '#f8d7da' : '#e9ecef',
        padding: '4px 8px',
        borderRadius: '6px'
      }}>
        {trend}
      </span>
    </div>
    <div style={{ marginTop: '15px' }}>
      <p style={{ 
        fontSize: window.innerWidth <= 480 ? '12px' : '13px', 
        color: '#666', 
        margin: '0 0 8px',
        fontWeight: '500'
      }}>
        {title}
      </p>
      <p style={{ 
        fontSize: window.innerWidth <= 480 ? '24px' : '32px', 
        fontWeight: '700', 
        color: color,
        margin: 0,
        lineHeight: '1.2'
      }}>
        {value}
      </p>
    </div>
  </div>
);

// ChartCard mejorado para responsive
const ChartCard = ({ title, icon, children }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: window.innerWidth <= 480 ? '20px' : '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: '2px solid #e9ecef',
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column'
  }}>
    <h4 style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: window.innerWidth <= 480 ? '14px' : '16px',
      fontWeight: '600',
      color: '#8B0000',
      marginBottom: '20px'
    }}>
      {icon}
      {title}
    </h4>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </div>
  </div>
);

// GaugeChart mejorado para responsive
const GaugeChart = ({ value, label }) => (
  <div style={{ textAlign: 'center', padding: '10px', width: '100%' }}>
    <div style={{
      width: 'min(200px, 40vw)',
      height: 'min(200px, 40vw)',
      margin: '0 auto',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <svg width="100%" height="100%" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="#e9ecef"
          strokeWidth="20"
        />
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="#28a745"
          strokeWidth="20"
          strokeDasharray={`${value * 5.03} 503`}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{ transition: 'all 1s ease' }}
        />
      </svg>
      <div style={{
        position: 'absolute',
        fontSize: 'clamp(24px, 6vw, 36px)',
        fontWeight: '700',
        color: '#28a745'
      }}>
        {value}%
      </div>
    </div>
    <p style={{ 
      fontSize: window.innerWidth <= 480 ? '12px' : '14px', 
      color: '#666', 
      marginTop: '15px' 
    }}>
      {label}
    </p>
  </div>
);

// PieChart mejorado para responsive
const PieChart = ({ data }) => {
  let currentAngle = 0;
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: window.innerWidth <= 480 ? '15px' : '30px', 
      padding: '10px',
      flexDirection: window.innerWidth <= 480 ? 'column' : 'row',
      width: '100%'
    }}>
      <svg width={window.innerWidth <= 480 ? '150' : '180'} height={window.innerWidth <= 480 ? '150' : '180'} viewBox="0 0 200 200">
        {data.map((item, i) => {
          const angle = (item.value / 100) * 360;
          const startAngle = currentAngle;
          currentAngle += angle;
          
          const startRad = (startAngle - 90) * Math.PI / 180;
          const endRad = (startAngle + angle - 90) * Math.PI / 180;
          
          const x1 = 100 + 80 * Math.cos(startRad);
          const y1 = 100 + 80 * Math.sin(startRad);
          const x2 = 100 + 80 * Math.cos(endRad);
          const y2 = 100 + 80 * Math.sin(endRad);
          
          const largeArc = angle > 180 ? 1 : 0;
          
          return (
            <path
              key={i}
              d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={item.color}
              opacity="0.9"
              style={{ 
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
            />
          );
        })}
      </svg>
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: window.innerWidth <= 480 ? '1fr' : '1fr',
        gap: '8px'
      }}>
        {data.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              background: item.color,
              borderRadius: '3px'
            }}></div>
            <span style={{ fontSize: window.innerWidth <= 480 ? '12px' : '14px', color: '#666' }}>
              {item.label}: <strong>{item.value}%</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// LineChart mejorado para responsive
const LineChart = () => {
  const data = [
    { mes: 'Ene', entradas: 45, salidas: 38 },
    { mes: 'Feb', entradas: 52, salidas: 42 },
    { mes: 'Mar', entradas: 48, salidas: 50 },
    { mes: 'Abr', entradas: 61, salidas: 45 },
    { mes: 'May', entradas: 55, salidas: 53 },
    { mes: 'Jun', entradas: 67, salidas: 48 }
  ];

  return (
    <div style={{ padding: '10px', width: '100%' }}>
      <svg width="100%" height="150" viewBox="0 0 400 200">
        <polyline
          points={data.map((d, i) => `${i * 80 + 40},${180 - d.entradas * 2}`).join(' ')}
          fill="none"
          stroke="#28a745"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={data.map((d, i) => `${i * 80 + 40},${180 - d.salidas * 2}`).join(' ')}
          fill="none"
          stroke="#dc3545"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {data.map((d, i) => (
          <text
            key={i}
            x={i * 80 + 40}
            y="195"
            textAnchor="middle"
            fontSize="12"
            fill="#666"
          >
            {d.mes}
          </text>
        ))}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '10px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '15px', height: '3px', background: '#28a745' }}></div>
          <span style={{ fontSize: window.innerWidth <= 480 ? '12px' : '14px', color: '#666' }}>Entradas</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '15px', height: '3px', background: '#dc3545' }}></div>
          <span style={{ fontSize: window.innerWidth <= 480 ? '12px' : '14px', color: '#666' }}>Salidas</span>
        </div>
      </div>
    </div>
  );
};

// Vista de Productos - Mejorada para responsive
const ProductosView = ({ productos }) => (
  <div>
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      marginBottom: '30px',
      flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
      gap: window.innerWidth <= 768 ? '15px' : '0'
    }}>
      <h2 style={{ 
        fontSize: 'clamp(24px, 4vw, 28px)', 
        fontWeight: '700', 
        color: '#8B0000', 
        margin: 0 
      }}>
        Catálogo de Productos
      </h2>
      <div style={{ 
        display: 'flex', 
        gap: '10px',
        flexWrap: 'wrap',
        justifyContent: window.innerWidth <= 768 ? 'center' : 'flex-end'
      }}>
        <button style={{
          padding: '10px 20px',
          background: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.3s ease',
          fontSize: window.innerWidth <= 480 ? '12px' : '14px'
        }}>
          <Upload size={window.innerWidth <= 480 ? 16 : 18} />
          Exportar
        </button>
        <button style={{
          padding: '10px 20px',
          background: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.3s ease',
          fontSize: window.innerWidth <= 480 ? '12px' : '14px'
        }}>
          <Download size={window.innerWidth <= 480 ? 16 : 18} />
          Importar
        </button>
      </div>
    </div>

    <div style={{
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      width: '100%'
    }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          minWidth: window.innerWidth <= 768 ? '800px' : 'auto'
        }}>
          <thead>
            <tr style={{ background: 'linear-gradient(135deg, #8B0000, #6a0000)' }}>
              <th style={tableHeaderStyle}>No.</th>
              <th style={tableHeaderStyle}>No. Inventario</th>
              <th style={tableHeaderStyle}>Características</th>
              <th style={tableHeaderStyle}>Marca</th>
              <th style={tableHeaderStyle}>Modelo</th>
              <th style={tableHeaderStyle}>Serie</th>
              <th style={tableHeaderStyle}>Estado</th>
              <th style={tableHeaderStyle}>Color</th>
              <th style={tableHeaderStyle}>Observaciones</th>
              <th style={tableHeaderStyle}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto, index) => (
              <tr key={producto.id} style={{
                borderBottom: '1px solid #e9ecef',
                transition: 'background 0.2s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#f8f9fa'}
              onMouseOut={(e) => e.currentTarget.style.background = 'white'}
              >
                <td style={tableCellStyle}>{index + 1}</td>
                <td style={tableCellStyle}>
                  <span style={{
                    background: '#e3f2fd',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontWeight: '600',
                    color: '#1976d2',
                    fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                    display: 'inline-block',
                    whiteSpace: 'nowrap'
                  }}>
                    {producto.inventario}
                  </span>
                </td>
                <td style={{...tableCellStyle, maxWidth: '200px'}}>
                  <span style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {producto.caracteristicas}
                  </span>
                </td>
                <td style={tableCellStyle}>{producto.marca}</td>
                <td style={tableCellStyle}>{producto.modelo}</td>
                <td style={tableCellStyle}>
                  <span style={{ 
                    fontSize: window.innerWidth <= 480 ? '10px' : '12px', 
                    color: '#666',
                    fontFamily: 'monospace'
                  }}>
                    {producto.serie}
                  </span>
                </td>
                <td style={tableCellStyle}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '20px',
                    fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                    fontWeight: '600',
                    background: producto.estado === 'Activo' ? '#d4edda' : '#fff3cd',
                    color: producto.estado === 'Activo' ? '#155724' : '#856404',
                    display: 'inline-block',
                    whiteSpace: 'nowrap'
                  }}>
                    {producto.estado}
                  </span>
                </td>

                <td style={tableCellStyle}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '20px',
                    fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                    fontWeight: '600',

                    display: 'inline-block',
                    whiteSpace: 'nowrap'
                  }}>
                    {producto.color}
                  </span>
                </td>

                <td style={tableCellStyle}>
                  <span style={{ 
                    fontSize: window.innerWidth <= 480 ? '10px' : '12px', 
                    color: '#666', 
                    fontStyle: producto.observaciones ? 'normal' : 'italic',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {producto.observaciones || 'Sin observaciones'}
                  </span>
                </td>
                <td style={tableCellStyle}>
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <button style={actionButtonStyle('#007bff')} title="Editar">
                      <Edit2 size={window.innerWidth <= 480 ? 12 : 14} />
                    </button>
                    <button style={actionButtonStyle('#dc3545')} title="Eliminar">
                      <Trash2 size={window.innerWidth <= 480 ? 12 : 14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// Vista de Agregar Producto - Mejorada para responsive
const AgregarProductoView = () => {
  const [formData, setFormData] = useState({
    inventario: '',
    caracteristicas: '',
    marca: '',
    modelo: '',
    serie: '',
    estado: 'Activo',
    color: '',
    observaciones: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Producto registrado exitosamente');
    setFormData({
      inventario: '',
      caracteristicas: '',
      marca: '',
      modelo: '',
      serie: '',
      estado: 'Activo',
      color: '',
      observaciones: ''
    });
  };

  return (
    <div>
      <h2 style={{ 
        fontSize: 'clamp(24px, 4vw, 28px)', 
        fontWeight: '700', 
        color: '#8B0000', 
        marginBottom: '30px' 
      }}>
        Registrar Nuevo Producto
      </h2>

      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: window.innerWidth <= 480 ? '20px' : '30px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      }}>
        <form onSubmit={handleSubmit}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <FormField
              label="No. de Inventario"
              required
              value={formData.inventario}
              onChange={(e) => setFormData({...formData, inventario: e.target.value})}
              placeholder="INV-001"
            />
            <FormField
              label="Características"
              required
              value={formData.caracteristicas}
              onChange={(e) => setFormData({...formData, caracteristicas: e.target.value})}
              placeholder="Descripción del producto"
            />
            <FormField
              label="Marca"
              required
              value={formData.marca}
              onChange={(e) => setFormData({...formData, marca: e.target.value})}
              placeholder="Marca del producto"
            />
            <FormField
              label="Modelo"
              required
              value={formData.modelo}
              onChange={(e) => setFormData({...formData, modelo: e.target.value})}
              placeholder="Modelo"
            />
            <FormField
              label="Número de Serie"
              required
              value={formData.serie}
              onChange={(e) => setFormData({...formData, serie: e.target.value})}
              placeholder="SN123456"
            />
            <FormField
              label="Color"
              required
              value={formData.color}
              onChange={(e) => setFormData({...formData, color: e.target.value})}
              placeholder="Color"
            />
            <div>
              <label style={labelStyle}>Estado *</label>
              <select
                value={formData.estado}
                onChange={(e) => setFormData({...formData, estado: e.target.value})}
                style={inputStyle}
                required
              >
                <option value="Activo">Activo</option>
                <option value="Mantenimiento">Mantenimiento</option>
                <option value="Baja">Baja</option>
                <option value="En Reparación">En Reparación</option>
              </select>
            </div>
          </div>
          
          <div style={{ marginBottom: '30px' }}>
            <label style={labelStyle}>Observaciones</label>
            <textarea
              value={formData.observaciones}
              onChange={(e) => setFormData({...formData, observaciones: e.target.value})}
              style={{...inputStyle, minHeight: '100px', resize: 'vertical'}}
              placeholder="Observaciones adicionales (opcional)"
            />
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '15px',
            flexDirection: window.innerWidth <= 480 ? 'column' : 'row'
          }}>
            <button
              type="submit"
              style={{
                padding: window.innerWidth <= 480 ? '12px 30px' : '15px 40px',
                background: 'linear-gradient(135deg, #28a745, #20c997)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: window.innerWidth <= 480 ? '14px' : '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                flex: window.innerWidth <= 480 ? 1 : 'none'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(40, 167, 69, 0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <Save size={window.innerWidth <= 480 ? 16 : 18} />
              Registrar Producto
            </button>
            <button
              type="button"
              onClick={() => setFormData({
                inventario: '',
                caracteristicas: '',
                marca: '',
                modelo: '',
                serie: '',
                estado: 'Activo',
                color: '',
                observaciones: ''
              })}
              style={{
                padding: window.innerWidth <= 480 ? '12px 30px' : '15px 40px',
                background: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: window.innerWidth <= 480 ? '14px' : '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                flex: window.innerWidth <= 480 ? 1 : 'none'
              }}
            >
              <X size={window.innerWidth <= 480 ? 16 : 18} />
              Limpiar Formulario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Vista de Movimientos - Mejorada para responsive
const MovimientosView = () => (
  <div>
    <h2 style={{ 
      fontSize: 'clamp(24px, 4vw, 28px)', 
      fontWeight: '700', 
      color: '#8B0000', 
      marginBottom: '30px' 
    }}>
      Registro de Movimientos
    </h2>

    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
      gap: '20px',
      marginBottom: '30px'
    }}>
      <MovimientoCard
        tipo="ENTRADA"
        icon={<ArrowUpCircle size={48} />}
        color="#28a745"
        descripcion="Registrar ingreso de productos al inventario"
      />
      <MovimientoCard
        tipo="SALIDA"
        icon={<ArrowDownCircle size={48} />}
        color="#dc3545"
        descripcion="Registrar salida de productos del inventario"
      />
      <MovimientoCard
        tipo="AJUSTE"
        icon={<Scale size={48} />}
        color="#ffc107"
        descripcion="Realizar ajustes de inventario"
      />
    </div>

    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: window.innerWidth <= 480 ? '20px' : '30px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
    }}>
      <h3 style={{ 
        fontSize: 'clamp(18px, 3vw, 20px)', 
        fontWeight: '600', 
        color: '#8B0000', 
        marginBottom: '20px' 
      }}>
        Historial de Movimientos Recientes
      </h3>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        {[
          { fecha: '2025-11-10', tipo: 'ENTRADA', cantidad: 10, descripcion: 'Compra de computadoras', color: '#28a745', icon: <ArrowUpCircle size={24} /> },
          { fecha: '2025-11-09', tipo: 'SALIDA', cantidad: 3, descripcion: 'Asignación a departamento', color: '#dc3545', icon: <ArrowDownCircle size={24} /> },
          { fecha: '2025-11-08', tipo: 'ENTRADA', cantidad: 5, descripcion: 'Recepción de mobiliario', color: '#28a745', icon: <ArrowUpCircle size={24} /> },
          { fecha: '2025-11-07', tipo: 'AJUSTE', cantidad: 2, descripcion: 'Corrección de inventario', color: '#ffc107', icon: <Scale size={24} /> }
        ].map((mov, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: window.innerWidth <= 480 ? '15px' : '20px',
            padding: window.innerWidth <= 480 ? '12px' : '15px',
            background: '#f8f9fa',
            borderRadius: '10px',
            borderLeft: `4px solid ${mov.color}`,
            flexWrap: window.innerWidth <= 480 ? 'wrap' : 'nowrap'
          }}>
            <div style={{
              width: window.innerWidth <= 480 ? '50px' : '60px',
              height: window.innerWidth <= 480 ? '50px' : '60px',
              background: `${mov.color}20`,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: window.innerWidth <= 480 ? '18px' : '24px',
              fontWeight: '700',
              color: mov.color,
              flexShrink: 0
            }}>
              {mov.cantidad}
            </div>
            <div style={{ flex: 1, minWidth: window.innerWidth <= 480 ? '200px' : 'auto' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                marginBottom: '5px',
                flexWrap: 'wrap'
              }}>
                <span style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: window.innerWidth <= 480 ? '11px' : '12px',
                  fontWeight: '600',
                  background: mov.color,
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  flexShrink: 0
                }}>
                  {mov.icon}
                  {mov.tipo}
                </span>
                <span style={{ 
                  fontSize: window.innerWidth <= 480 ? '11px' : '13px', 
                  color: '#666',
                  flexShrink: 0
                }}>
                  {mov.fecha}
                </span>
              </div>
              <p style={{ 
                margin: 0, 
                fontSize: window.innerWidth <= 480 ? '13px' : '14px', 
                color: '#333' 
              }}>
                {mov.descripcion}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Vista de Reportes - Mejorada para responsive
const ReportesView = () => (
  <div>
    <h2 style={{ 
      fontSize: 'clamp(24px, 4vw, 28px)', 
      fontWeight: '700', 
      color: '#8B0000', 
      marginBottom: '30px' 
    }}>
      Reportes y Análisis
    </h2>

    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
      gap: '20px'
    }}>
      <ReporteCard
        title="Reporte General de Inventario"
        icon={<BarChart3 size={48} />}
        description="Exportar listado completo de productos"
        buttonLabel="Generar Excel"
        color="#007bff"
      />
      <ReporteCard
        title="Reporte de Movimientos"
        icon={<FileText size={48} />}
        description="Historial de entradas y salidas"
        buttonLabel="Generar Excel"
        color="#28a745"
      />
      <ReporteCard
        title="Reporte de Valor"
        icon={<TrendingUp size={48} />}
        description="Valorización del inventario"
        buttonLabel="Generar Excel"
        color="#ffc107"
      />
      <ReporteCard
        title="Reporte por Estado"
        icon={<Activity size={48} />}
        description="Productos agrupados por estado"
        buttonLabel="Generar Excel"
        color="#6f42c1"
      />
    </div>

    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: window.innerWidth <= 480 ? '20px' : '30px',
      marginTop: '30px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
    }}>
      <h3 style={{ 
        fontSize: 'clamp(18px, 3vw, 20px)', 
        fontWeight: '600', 
        color: '#8B0000', 
        marginBottom: '20px' 
      }}>
        Filtros de Reporte Personalizado
      </h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
        gap: '15px',
        marginBottom: '20px'
      }}>
        <div>
          <label style={labelStyle}>Fecha Desde</label>
          <input type="date" style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Fecha Hasta</label>
          <input type="date" style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Estado</label>
          <select style={inputStyle}>
            <option>Todos</option>
            <option>Activo</option>
            <option>Mantenimiento</option>
            <option>Baja</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Tipo de Movimiento</label>
          <select style={inputStyle}>
            <option>Todos</option>
            <option>Entrada</option>
            <option>Salida</option>
            <option>Ajuste</option>
          </select>
        </div>
      </div>
      <button style={{
        padding: window.innerWidth <= 480 ? '10px 20px' : '12px 30px',
        background: 'linear-gradient(135deg, #8B0000, #C5A047)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: window.innerWidth <= 480 ? '14px' : '16px',
        fontWeight: '600',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
      }}>
        <Download size={window.innerWidth <= 480 ? 16 : 18} />
        Generar Reporte Personalizado
      </button>
    </div>
  </div>
);

// Vista de Configuración - Mejorada para responsive
const ConfiguracionView = ({ users, setUsers, currentUser }) => {
  const [showUserList, setShowUserList] = useState(false);

  return (
    <div>
      <h2 style={{ 
        fontSize: 'clamp(24px, 4vw, 28px)', 
        fontWeight: '700', 
        color: '#8B0000', 
        marginBottom: '30px' 
      }}>
        Configuración del Sistema
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <ConfigCard
          title="Respaldo de Base de Datos"
          icon={<Database size={48} />}
          description="Exportar o importar respaldos del sistema"
          actions={[
            { label: 'Crear Respaldo', color: '#28a745', icon: <Download size={18} /> },
            { label: 'Restaurar Respaldo', color: '#007bff', icon: <Upload size={18} /> }
          ]}
        />
        <ConfigCard
          title="Gestión de Usuarios"
          icon={<Users size={48} />}
          description="Administrar usuarios y permisos"
          actions={[
            { label: 'Ver Usuarios', color: '#6f42c1', icon: <Users size={18} />, onClick: () => setShowUserList(!showUserList) }
          ]}
        />
        <ConfigCard
          title="Información del Sistema"
          icon={<Info size={48} />}
          description="Versión 1.0 - Sistema de Control de Inventario Municipal"
          actions={[
            { label: 'Ver Detalles', color: '#17a2b8', icon: <Info size={18} /> }
          ]}
        />
      </div>

      {showUserList && (
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: window.innerWidth <= 480 ? '20px' : '30px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          animation: 'fadeInUp 0.4s ease-out'
        }}>
          <h3 style={{ 
            fontSize: 'clamp(18px, 3vw, 20px)', 
            fontWeight: '600', 
            color: '#8B0000', 
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <Users size={24} />
            Lista de Usuarios Registrados
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              minWidth: window.innerWidth <= 768 ? '800px' : 'auto'
            }}>
              <thead>
                <tr style={{ background: 'linear-gradient(135deg, #8B0000, #6a0000)' }}>
                  <th style={tableHeaderStyle}>ID</th>
                  <th style={tableHeaderStyle}>Nombre</th>
                  <th style={tableHeaderStyle}>Usuario</th>
                  <th style={tableHeaderStyle}>Rol</th>
                  <th style={tableHeaderStyle}>Fecha de Creación</th>
                  <th style={tableHeaderStyle}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} style={{
                    borderBottom: '1px solid #e9ecef',
                    background: user.id === currentUser?.id ? '#fff3cd' : 'white',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    if (user.id !== currentUser?.id) {
                      e.currentTarget.style.background = '#f8f9fa';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (user.id !== currentUser?.id) {
                      e.currentTarget.style.background = 'white';
                    }
                  }}
                  >
                    <td style={tableCellStyle}>{user.id}</td>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: window.innerWidth <= 480 ? '30px' : '35px',
                          height: window.innerWidth <= 480 ? '30px' : '35px',
                          background: 'linear-gradient(135deg, #8B0000, #C5A047)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <User size={window.innerWidth <= 480 ? 14 : 18} color="white" />
                        </div>
                        <span style={{ 
                          fontWeight: '600',
                          fontSize: window.innerWidth <= 480 ? '12px' : '14px'
                        }}>
                          {user.nombre}
                        </span>
                      </div>
                    </td>
                    <td style={tableCellStyle}>
                      <span style={{
                        background: '#e3f2fd',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        fontWeight: '600',
                        color: '#1976d2',
                        fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                        display: 'inline-block',
                        whiteSpace: 'nowrap'
                      }}>
                        {user.username}
                      </span>
                    </td>
                    <td style={tableCellStyle}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '20px',
                        fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                        fontWeight: '600',
                        background: user.rol === 'Administrador' ? '#d4edda' : '#e7f3ff',
                        color: user.rol === 'Administrador' ? '#155724' : '#004085',
                        display: 'inline-block',
                        whiteSpace: 'nowrap'
                      }}>
                        {user.rol}
                      </span>
                    </td>
                    <td style={tableCellStyle}>{user.fechaCreacion}</td>
                    <td style={tableCellStyle}>
                      {user.id === currentUser?.id ? (
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                          fontWeight: '600',
                          background: '#fff3cd',
                          color: '#856404',
                          display: 'inline-block',
                          whiteSpace: 'nowrap'
                        }}>
                          Sesión Activa
                        </span>
                      ) : (
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: window.innerWidth <= 480 ? '10px' : '12px',
                          fontWeight: '600',
                          background: '#e9ecef',
                          color: '#6c757d',
                          display: 'inline-block',
                          whiteSpace: 'nowrap'
                        }}>
                          Inactivo
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{
            marginTop: '20px',
            padding: '15px',
            background: '#e7f3ff',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: window.innerWidth <= 480 ? '12px' : '14px',
            color: '#004085'
          }}>
            <Info size={18} />
            <span>Total de usuarios registrados: <strong>{users.length}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
};

// Componentes auxiliares actualizados para responsive
const ReporteCard = ({ title, icon, description, buttonLabel, color }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: window.innerWidth <= 480 ? '20px' : '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    height: '100%'
  }}>
    <div style={{ color: color, marginBottom: '15px' }}>{icon}</div>
    <h4 style={{ 
      fontSize: window.innerWidth <= 480 ? '16px' : '18px', 
      fontWeight: '600', 
      color: '#333', 
      marginBottom: '10px' 
    }}>
      {title}
    </h4>
    <p style={{ 
      fontSize: window.innerWidth <= 480 ? '13px' : '14px', 
      color: '#666', 
      marginBottom: '20px', 
      flex: 1 
    }}>
      {description}
    </p>
    <button style={{
      padding: window.innerWidth <= 480 ? '10px 15px' : '12px 20px',
      background: color,
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: window.innerWidth <= 480 ? '13px' : '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    }}>
      <Download size={window.innerWidth <= 480 ? 14 : 16} />
      {buttonLabel}
    </button>
  </div>
);

const ConfigCard = ({ title, icon, description, actions }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: window.innerWidth <= 480 ? '20px' : '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  }}>
    <div style={{ color: '#8B0000', marginBottom: '15px' }}>{icon}</div>
    <h4 style={{ 
      fontSize: window.innerWidth <= 480 ? '16px' : '18px', 
      fontWeight: '600', 
      color: '#333', 
      marginBottom: '10px' 
    }}>
      {title}
    </h4>
    <p style={{ 
      fontSize: window.innerWidth <= 480 ? '13px' : '14px', 
      color: '#666', 
      marginBottom: '20px',
      flex: 1
    }}>
      {description}
    </p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {actions.map((action, i) => (
        <button 
          key={i} 
          onClick={action.onClick}
          style={{
            padding: window.innerWidth <= 480 ? '8px 15px' : '10px 20px',
            background: action.color,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: window.innerWidth <= 480 ? '12px' : '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          {action.icon}
          {action.label}
        </button>
      ))}
    </div>
  </div>
);

const MovimientoCard = ({ tipo, icon, color, descripcion }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: window.innerWidth <= 480 ? '20px' : '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    borderTop: `4px solid ${color}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
  }}
  >
    <div style={{ color: color, marginBottom: '15px' }}>{icon}</div>
    <h4 style={{ 
      fontSize: window.innerWidth <= 480 ? '16px' : '18px', 
      fontWeight: '600', 
      color: color, 
      marginBottom: '10px' 
    }}>
      {tipo}
    </h4>
    <p style={{ 
      fontSize: window.innerWidth <= 480 ? '13px' : '14px', 
      color: '#666', 
      margin: 0,
      flex: 1
    }}>
      {descripcion}
    </p>
  </div>
);

// Estilos constantes actualizados
const tableHeaderStyle = {
  padding: window.innerWidth <= 480 ? '12px 8px' : '15px',
  textAlign: 'left',
  color: 'white',
  fontWeight: '600',
  fontSize: window.innerWidth <= 480 ? '12px' : '14px',
  whiteSpace: 'nowrap'
};

const tableCellStyle = {
  padding: window.innerWidth <= 480 ? '12px 8px' : '15px',
  fontSize: window.innerWidth <= 480 ? '12px' : '14px',
  color: '#333',
  verticalAlign: 'top'
};

const actionButtonStyle = (color) => ({
  padding: window.innerWidth <= 480 ? '4px 8px' : '6px 10px',
  background: color,
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: window.innerWidth <= 480 ? '12px' : '14px',
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
});

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontSize: window.innerWidth <= 480 ? '13px' : '14px',
  fontWeight: '600',
  color: '#333'
};

const inputStyle = {
  width: '100%',
  padding: window.innerWidth <= 480 ? '10px' : '12px',
  border: '2px solid #e9ecef',
  borderRadius: '8px',
  fontSize: window.innerWidth <= 480 ? '13px' : '14px',
  outline: 'none',
  transition: 'border-color 0.3s ease',
  boxSizing: 'border-box'
};

const iconStyle = {
  position: 'absolute',
  left: '15px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#666'
};

const eyeIconStyle = {
  position: 'absolute',
  right: '15px',
  top: '50%',
  transform: 'translateY(-50%)',
  cursor: 'pointer',
  color: '#666'
};

const errorBoxStyle = {
  background: '#f8d7da',
  border: '1px solid #f5c6cb',
  color: '#721c24',
  padding: '12px',
  borderRadius: '8px',
  marginBottom: '20px',
  fontSize: '14px',
  display: 'flex',
  alignItems: 'center',
  gap: '10px'
};

const primaryButtonStyle = {
  flex: 1,
  padding: '16px',
  background: 'linear-gradient(135deg, #8B0000, #C5A047)',
  color: 'white',
  border: 'none',
  borderRadius: '10px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

const secondaryButtonStyle = {
  flex: 1,
  padding: '16px',
  background: '#6c757d',
  color: 'white',
  border: 'none',
  borderRadius: '10px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

// Componente FormField actualizado
const FormField = ({ label, required, ...props }) => (
  <div>
    <label style={labelStyle}>
      {label} {required && <span style={{ color: '#dc3545' }}>*</span>}
    </label>
    <input style={inputStyle} required={required} {...props} />
  </div>
);

export default App;