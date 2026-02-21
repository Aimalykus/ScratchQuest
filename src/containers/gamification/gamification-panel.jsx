import React, { useState, useEffect } from 'react';
import movementCurriculum from './curriculum/movement';
import looksCurriculum from './curriculum/looks';
import soundCurriculum from './curriculum/sound';
import eventsCurriculum from './curriculum/events';
import controlCurriculum from './curriculum/control';
import sensingCurriculum from './curriculum/sensing';
import operatorsCurriculum from './curriculum/operators';

// Cores oficiais do Scratch para cada categoria
const CATEGORIES = [
  { id: 'motion', name: 'Movimento', icon: '↔️', color: '#4C97FF' },
  { id: 'looks', name: 'Aparência', icon: '👁️', color: '#9966FF' },
  { id: 'sound', name: 'Som', icon: '🔊', color: '#CF63CF' },
  { id: 'events', name: 'Eventos', icon: '🎯', color: '#FFBF00' },
  { id: 'control', name: 'Controle', icon: '⚙️', color: '#FFAB19' },
  { id: 'sensing', name: 'Sensores', icon: '📡', color: '#5CB1D6' },
  { id: 'operators', name: 'Operadores', icon: '➕', color: '#59C059' }
];

const Section = React.memo(({ section, stepId, categoryId, studentId }) => {
  const [open, setOpen] = useState(false);

  // Obter progresso do aluno
  const getStudentProgress = () => {
    const saved = localStorage.getItem('scratchStudents');
    return saved ? JSON.parse(saved) : {};
  };

  // Verificar se este desafio está concluído
  const isChallengeCompleted = () => {
    const progress = getStudentProgress();
    const studentData = progress[studentId];
    if (!studentData || !studentData[categoryId]) return false;

    const challengeKey = `${stepId}-${section.title}`;
    return studentData[categoryId].completedChallenges?.includes(challengeKey) || false;
  };

  const isCompleted = isChallengeCompleted();

  return (
    <div style={{
      border: '1px solid #e1e4e8',
      borderRadius: '6px',
      marginTop: '12px',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {isCompleted && (
        <div style={{
          position: 'absolute',
          top: '4px',
          right: '4px',
          background: '#28a745',
          color: 'white',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          zIndex: 2
        }}>
          ✓
        </div>
      )}

      <div
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          background: '#f6f8fa',
          cursor: 'pointer',
          fontSize: '14px',
          color: '#24292f',
          userSelect: 'none'
        }}
      >
        <span>
          {section.icon === 'leaf' && '📘 '}
          {section.icon === 'tv' && '🎬 '}
          {section.icon === 'star' && '⭐ '}
          {section.title}
        </span>
        <span style={{
          fontSize: '12px',
          color: '#6e7781',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.2s'
        }}>
          ▼
        </span>
      </div>

      {open && (
        <div style={{
          padding: '16px',
          background: '#ffffff',
          fontSize: '14px',
          lineHeight: '1.5',
          borderTop: '1px solid #e1e4e8'
        }}>
          {section.type === 'video' ? (
            <div style={{ marginTop: '8px' }}>
              <div style={{
                marginBottom: '12px',
                fontSize: '14px',
                color: '#24292f',
                lineHeight: '1.5'
              }}>
                {section.content}
              </div>
              <video
                controls
                playsInline
                style={{
                  width: '100%',
                  maxHeight: '200px',
                  borderRadius: '6px',
                  background: '#f0f0f0'
                }}
              >
                <source src={section.src} type="video/mp4" />
                Seu navegador não suporta vídeos MP4.
              </video>
              <div style={{
                marginTop: '8px',
                fontSize: '12px',
                color: '#6e7781',
                textAlign: 'center'
              }}>
                📹 Vídeo demonstrativo
              </div>
            </div>
          ) : section.type === 'challenge' ? (
            <div style={{
              background: '#f0f9ff',
              border: '1px solid #7dd3fc',
              borderRadius: '6px',
              padding: '16px',
              marginTop: '8px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px'
              }}>
                <div style={{
                  background: '#0369a1',
                  color: 'white',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  fontSize: '12px',
                  fontWeight: '600',
                  marginRight: '8px'
                }}>
                  DESAFIO
                </div>
                <strong style={{ color: '#0369a1', fontSize: '14px' }}>{section.title}</strong>
              </div>
              <div style={{
                whiteSpace: 'pre-line',
                color: '#0c4a6e',
                fontSize: '14px',
                lineHeight: '1.5',
                backgroundColor: 'rgba(255, 255, 255, 0.7)',
                padding: '12px',
                borderRadius: '4px'
              }}>
                {section.content}
              </div>
            </div>
          ) : (
            <div style={{ whiteSpace: 'pre-line', color: '#24292f', lineHeight: '1.6' }}>
              {section.content}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

Section.displayName = 'Section';

// Componente de identificação do aluno
const StudentLogin = ({ onLogin, lastStudentId }) => {
  const [studentId, setStudentId] = useState(lastStudentId || '');
  const [isNewStudent, setIsNewStudent] = useState(!lastStudentId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (studentId.trim()) {
      onLogin(studentId.trim());
    }
  };

  return (
    <div style={{
      width: '320px',
      height: 'calc(100vh - 40px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Segoe UI", Helvetica, Arial, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '32px',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '280px',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '48px',
          marginBottom: '20px'
        }}>
          🎓
        </div>

        <h2 style={{
          margin: '0 0 8px 0',
          fontSize: '24px',
          fontWeight: '700',
          color: '#333'
        }}>
          Scratch Classroom
        </h2>

        <p style={{
          fontSize: '14px',
          color: '#666',
          marginBottom: '24px',
          lineHeight: '1.5'
        }}>
          Digite seu identificador para acessar seu progresso
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Ex: aluno_gabriel, ana_01, pc_sala_3"
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '2px solid #e1e4e8',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '16px',
              boxSizing: 'border-box',
              transition: 'all 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#4C97FF'}
            onBlur={(e) => e.target.style.borderColor = '#e1e4e8'}
            autoFocus
          />

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              background: '#4C97FF',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#3a7bd5'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#4C97FF'}
          >
            {isNewStudent ? 'Iniciar Progresso' : 'Continuar'}
          </button>
        </form>

        <div style={{
          marginTop: '20px',
          padding: '12px',
          background: '#f8f9fa',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#666',
          textAlign: 'left'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '4px' }}>📌 Como identificar:</div>
          <div>• Seu nome: <code>aluno_seunome</code></div>
          <div>• Código: <code>codigo_123</code></div>
          <div>• Computador: <code>pc_sala_3</code></div>
        </div>

        <div style={{
          marginTop: '16px',
          fontSize: '11px',
          color: '#999'
        }}>
          Seus dados são salvos apenas neste navegador
        </div>
      </div>
    </div>
  );
};

// Funções para gerenciar progresso
const loadProgress = (studentId) => {
  const saved = localStorage.getItem('scratchStudents');
  const allStudents = saved ? JSON.parse(saved) : {};

  if (!allStudents[studentId]) {
    // Inicializar estrutura vazia
    allStudents[studentId] = {};
    CATEGORIES.forEach(category => {
      allStudents[studentId][category.id] = {
        completedSteps: [],
        completedChallenges: [],
        points: 0
      };
    });
    saveProgress(studentId, allStudents[studentId]);
  }

  return allStudents[studentId];
};

const saveProgress = (studentId, progressData) => {
  const saved = localStorage.getItem('scratchStudents');
  const allStudents = saved ? JSON.parse(saved) : {};
  allStudents[studentId] = progressData;
  localStorage.setItem('scratchStudents', JSON.stringify(allStudents));
  localStorage.setItem('scratchLastStudent', studentId); // Salvar último aluno
};

const markStepCompleted = (studentId, categoryId, stepId, points) => {
  const progress = loadProgress(studentId);
  const categoryProgress = progress[categoryId];

  if (!categoryProgress.completedSteps.includes(stepId)) {
    categoryProgress.completedSteps.push(stepId);
    categoryProgress.points += points;

    // Marcar todos os desafios desta etapa como concluídos
    const challengeKey = `${stepId}-`;
    categoryProgress.completedChallenges = [
      ...new Set([
        ...categoryProgress.completedChallenges,
        ...categoryProgress.completedChallenges.filter(c => c.startsWith(challengeKey))
      ])
    ];

    saveProgress(studentId, progress);
    return true;
  }

  return false;
};

const GamificationPanel = () => {
  const [selectedCategory, setSelectedCategory] = useState('motion');
  const [studentId, setStudentId] = useState(null);
  const [studentProgress, setStudentProgress] = useState(null);

  // Verificar se há um aluno salvo
  useEffect(() => {
    const lastStudent = localStorage.getItem('scratchLastStudent');
    if (lastStudent) {
      setStudentId(lastStudent);
      const progress = loadProgress(lastStudent);
      setStudentProgress(progress);
    }
  }, []);

  // Função para obter o currículo correto
  const getCurrentCurriculum = () => {
    switch (selectedCategory) {
      case 'motion':
        return movementCurriculum;
      case 'looks':
        return looksCurriculum;
      case 'sound':
        return soundCurriculum;
      case 'events':
        return eventsCurriculum;
      case 'control':
        return controlCurriculum;
      case 'sensing':
        return sensingCurriculum;
      case 'operators':
        return operatorsCurriculum;
      default:
        return null;
    }
  };

  const handleStudentLogin = (id) => {
    setStudentId(id);
    const progress = loadProgress(id);
    setStudentProgress(progress);
  };

  const handleCompleteStep = (stepId, points) => {
    if (!studentId) return;

    const success = markStepCompleted(studentId, selectedCategory, stepId, points);
    if (success) {
      // Atualizar estado local
      const newProgress = loadProgress(studentId);
      setStudentProgress(newProgress);

      // Feedback visual
      alert(`✅ Etapa concluída! +${points} pontos\n\nSeu progresso foi salvo.`);
    }
  };

  // Calcular estatísticas
  const getStudentStats = () => {
    if (!studentProgress) return { totalPoints: 0, completedSteps: 0, totalSteps: 0 };

    let totalPoints = 0;
    let completedSteps = 0;
    let totalSteps = 0;

    CATEGORIES.forEach(category => {
      const categoryData = studentProgress[category.id];
      if (categoryData) {
        totalPoints += categoryData.points || 0;
        completedSteps += categoryData.completedSteps?.length || 0;
      }

      // Obter currículo para contar total de etapas
      const curriculum = getCurrentCurriculumForCategory(category.id);
      if (curriculum) {
        totalSteps += curriculum.steps?.length || 0;
      }
    });

    return { totalPoints, completedSteps, totalSteps };
  };

  const getCurrentCurriculumForCategory = (categoryId) => {
    switch (categoryId) {
      case 'motion': return movementCurriculum;
      case 'looks': return looksCurriculum;
      case 'sound': return soundCurriculum;
      case 'events': return eventsCurriculum;
      case 'control': return controlCurriculum;
      case 'sensing': return sensingCurriculum;
      case 'operators': return operatorsCurriculum;
      default: return null;
    }
  };

  const currentCurriculum = getCurrentCurriculum();
  const selectedCategoryData = CATEGORIES.find(c => c.id === selectedCategory);
  const stats = getStudentStats();

  const categoryProgress = studentProgress ? studentProgress[selectedCategory] : null;
  const completedSteps = categoryProgress?.completedSteps || [];
  const categoryPoints = categoryProgress?.points || 0;

  // Se não há aluno identificado, mostrar tela de login
  if (!studentId) {
    const lastStudentId = localStorage.getItem('scratchLastStudent');
    return <StudentLogin onLogin={handleStudentLogin} lastStudentId={lastStudentId} />;
  }

  return (
    <div style={{
      width: '320px',
      height: 'calc(100vh - 40px)',
      background: `linear-gradient(135deg, ${selectedCategoryData.color}15 0%, #f6f8fa 100%)`,
      borderLeft: `3px solid ${selectedCategoryData.color}`,
      overflowY: 'auto',
      fontFamily: '"Segoe UI", Helvetica, Arial, sans-serif',
      boxSizing: 'border-box',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Barra do Aluno */}
      <div style={{
        padding: '12px 16px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderBottom: `2px solid ${selectedCategoryData.color}20`,
        flexShrink: 0
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px'
        }}>
          <div>
            <div style={{
              fontSize: '14px',
              fontWeight: '600',
              color: selectedCategoryData.color,
              marginBottom: '2px'
            }}>
              👤 {studentId}
            </div>
            <div style={{
              fontSize: '11px',
              color: '#666',
              background: '#f0f0f0',
              padding: '2px 6px',
              borderRadius: '10px',
              display: 'inline-block'
            }}>
              ID do Aluno
            </div>
          </div>
          <div style={{
            background: selectedCategoryData.color,
            color: 'white',
            padding: '8px 12px',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 'bold',
            minWidth: '60px',
            textAlign: 'center'
          }}>
            {stats.totalPoints} pts
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <h3 style={{
            margin: '0',
            fontSize: '14px',
            fontWeight: '600',
            color: selectedCategoryData.color
          }}>
            📚 Categorias do Scratch
          </h3>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px'
          }}>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              const catProgress = studentProgress ? studentProgress[category.id] : null;
              const completedCount = catProgress?.completedSteps?.length || 0;

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  style={{
                    flex: '1 1 calc(33.333% - 4px)',
                    minWidth: '0',
                    height: '60px',
                    background: isSelected
                      ? category.color
                      : '#f6f8fa',
                    border: isSelected
                      ? `3px solid ${category.color}`
                      : '2px solid #e1e4e8',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    transition: 'all 0.2s',
                    padding: '4px',
                    boxShadow: isSelected
                      ? `0 4px 12px ${category.color}40`
                      : 'none',
                    position: 'relative'
                  }}
                >
                  {completedCount > 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-6px',
                      background: '#28a745',
                      color: 'white',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 'bold'
                    }}>
                      {completedCount}
                    </div>
                  )}

                  <span style={{ fontSize: '20px' }}>{category.icon}</span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    color: isSelected ? '#ffffff' : '#24292f',
                    textAlign: 'center',
                    lineHeight: '1.2'
                  }}>
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Conteúdo da Categoria Selecionada */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px'
      }}>
        {currentCurriculum ? (
          <div>
            {/* Cabeçalho do Currículo */}
            <div style={{
              marginBottom: '20px',
              paddingBottom: '16px',
              borderBottom: `2px solid ${selectedCategoryData.color}30`
            }}>
              <h2 style={{
                margin: '0 0 8px 0',
                fontSize: '18px',
                fontWeight: '600',
                color: selectedCategoryData.color,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{
                  background: selectedCategoryData.color,
                  color: 'white',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px'
                }}>
                  {selectedCategoryData.icon}
                </span>
                {currentCurriculum.title}
              </h2>
              <p style={{
                margin: '0',
                fontSize: '14px',
                color: '#57606a',
                lineHeight: '1.5'
              }}>
                {currentCurriculum.description}
              </p>
              <div style={{
                marginTop: '8px',
                fontSize: '13px',
                color: selectedCategoryData.color,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>📊 Pontos: {categoryPoints} / {currentCurriculum.totalPoints}</span>
                <span>📝 Progresso: {completedSteps.length} / {currentCurriculum.steps.length}</span>
              </div>

              {/* Barra de progresso */}
              <div style={{
                marginTop: '12px',
                height: '6px',
                background: '#e9ecef',
                borderRadius: '3px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(completedSteps.length / currentCurriculum.steps.length) * 100}%`,
                  height: '100%',
                  background: selectedCategoryData.color,
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>

            {/* Lista de Etapas */}
            {currentCurriculum.steps.map((step, index) => {
              const isStepCompleted = completedSteps.includes(step.id);

              return (
                <div
                  key={step.id}
                  style={{
                    background: isStepCompleted ? `${selectedCategoryData.color}08` : '#ffffff',
                    border: `2px solid ${isStepCompleted ? selectedCategoryData.color : '#e1e4e8'}`,
                    borderRadius: '8px',
                    padding: '16px',
                    marginBottom: '16px',
                    position: 'relative'
                  }}
                >
                  {isStepCompleted && (
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: selectedCategoryData.color,
                      color: 'white',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      ✓
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: isStepCompleted ? selectedCategoryData.color : '#6c757d',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      fontWeight: '600',
                      marginRight: '12px',
                      flexShrink: 0
                    }}>
                      {step.id}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: isStepCompleted ? selectedCategoryData.color : '#24292f',
                        marginBottom: '4px'
                      }}>
                        {step.title}
                      </div>
                      <div style={{
                        fontSize: '13px',
                        color: isStepCompleted ? selectedCategoryData.color : '#57606a'
                      }}>
                        🎯 {step.points} pontos
                      </div>
                    </div>
                  </div>

                  <div>
                    {step.sections.map((section, i) => (
                      <Section
                        key={`${step.id}-${i}`}
                        section={section}
                        stepId={step.id}
                        categoryId={selectedCategory}
                        studentId={studentId}
                      />
                    ))}
                  </div>

                  {!isStepCompleted ? (
                    <button
                      onClick={() => handleCompleteStep(step.id, step.points)}
                      style={{
                        marginTop: '16px',
                        width: '100%',
                        padding: '10px 16px',
                        background: selectedCategoryData.color,
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      <span>✓</span>
                      <span>Marcar etapa como concluída</span>
                    </button>
                  ) : (
                    <div style={{
                      marginTop: '16px',
                      padding: '10px 16px',
                      background: '#d4edda',
                      color: '#155724',
                      border: '1px solid #c3e6cb',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      textAlign: 'center'
                    }}>
                      ✓ Etapa concluída! +{step.points} pontos
                    </div>
                  )}

                  <div style={{
                    marginTop: '12px',
                    padding: '8px',
                    background: '#f8f9fa',
                    borderRadius: '4px',
                    fontSize: '12px',
                    color: '#666',
                    textAlign: 'center'
                  }}>
                    📝 <strong>Validação do professor:</strong> Após completar os desafios, peça para validar
                  </div>
                </div>
              );
            })}

            {/* Resumo do Progresso */}
            <div style={{
              marginTop: '20px',
              padding: '16px',
              background: `${selectedCategoryData.color}10`,
              border: `2px solid ${selectedCategoryData.color}40`,
              borderRadius: '8px'
            }}>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: selectedCategoryData.color,
                marginBottom: '12px',
                textAlign: 'center'
              }}>
                📊 Seu Progresso
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px',
                fontSize: '13px'
              }}>
                <span>Aluno:</span>
                <span><code>{studentId}</code></span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px',
                fontSize: '13px'
              }}>
                <span>Etapas concluídas:</span>
                <span><strong>{stats.completedSteps}</strong> / {stats.totalSteps}</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '13px'
              }}>
                <span>Pontos totais:</span>
                <span><strong>{stats.totalPoints}</strong> pontos</span>
              </div>

              <button
                onClick={() => {
                  setStudentId(null);
                  localStorage.removeItem('scratchLastStudent');
                }}
                style={{
                  marginTop: '12px',
                  width: '100%',
                  padding: '8px',
                  background: 'transparent',
                  color: '#666',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f8f9fa';
                  e.currentTarget.style.borderColor = '#999';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = '#ddd';
                }}
              >
                🔄 Mudar aluno
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            padding: '40px 20px',
            textAlign: 'center',
            color: selectedCategoryData.color
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '16px'
            }}>
              {selectedCategoryData.icon}
            </div>
            <h3 style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: '600',
              color: selectedCategoryData.color
            }}>
              Conteúdo em Desenvolvimento
            </h3>
            <p style={{
              margin: '0',
              fontSize: '14px',
              lineHeight: '1.5',
              color: selectedCategoryData.color
            }}>
              O currículo para a categoria{' '}
              <strong>{selectedCategoryData.name}</strong>{' '}
              está sendo preparado.
            </p>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{
        padding: '12px 16px',
        background: `linear-gradient(90deg, ${selectedCategoryData.color}15, ${selectedCategoryData.color}10)`,
        borderTop: `1px solid ${selectedCategoryData.color}30`,
        fontSize: '12px',
        color: selectedCategoryData.color,
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '4px', fontWeight: '600' }}>
          🎓 Sistema de Gamificação Scratch
        </div>
        <div style={{ fontSize: '11px' }}>
          Aluno: <code>{studentId}</code> • Total: <strong>{stats.totalPoints}</strong> pontos
        </div>
        <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.8 }}>
          ⚡ Dados salvos localmente (offline)
        </div>
      </div>
    </div>
  );
};

export default GamificationPanel;
