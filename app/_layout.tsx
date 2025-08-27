import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Text, StatusBar, Dimensions } from "react-native";
import { Provider as PaperProvider, Card, TextInput, Button } from "react-native-paper";

const { width } = Dimensions.get('window');

export default function App() {
  const [postId, setPostId] = useState("");
  const [post, setPost] = useState<{id:number, title:string, body:string} | null>(null);
  const [comments, setComments] = useState<{id:number, email:string, body:string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPost = async () => {
    if (!postId || isNaN(Number(postId)) || Number(postId) < 1 || Number(postId) > 100) {
      setError("Digite um ID válido entre 1 e 100");
      return;
    }

    setError("");
    setLoading(true);
    setPost(null);
    setComments([]);

    try {
      const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      if (!postRes.ok) throw new Error("Post não encontrado");
      const postData = await postRes.json();

      const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
      const commentsData = await commentsRes.json();

      setPost(postData);
      setComments(commentsData);
    } catch (err) {
      setError("Erro ao buscar dados");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PaperProvider>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      <View style={styles.gradientContainer}>
        {/* Camada de gradiente superior */}
        <View style={styles.gradientLayer1} />
        <View style={styles.gradientLayer2} />
        <View style={styles.gradientLayer3} />
        <View style={styles.gradientLayer4} />
        
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>📱 Post Explorer</Text>
            <Text style={styles.subtitle}>Descubra posts incríveis e seus comentários</Text>
          </View>

          <View style={styles.searchSection}>
            <TextInput
              label="ID do Post (1-100)"
              value={postId}
              onChangeText={setPostId}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
              theme={{
                colors: {
                  primary: '#667eea',
                  background: 'rgba(255,255,255,0.95)',
                  placeholder: '#9ca3af',
                  text: '#1f2937'
                }
              }}
              outlineColor="rgba(255,255,255,0.3)"
              activeOutlineColor="#667eea"
            />

            <Button 
              mode="contained" 
              onPress={fetchPost} 
              loading={loading} 
              style={styles.button}
              labelStyle={styles.buttonLabel}
              theme={{
                colors: {
                  primary: '#667eea'
                }
              }}
            >
              {loading ? 'BUSCANDO...' : '🔍 BUSCAR POST'}
            </Button>

            {error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.error}>⚠️ {error}</Text>
              </View>
            ) : null}
          </View>

          {post && (
            <View style={styles.postContainer}>
              <View style={styles.postCard}>
                <View style={styles.postGlow} />
                <View style={styles.postHeader}>
                  <View style={styles.postIdBadge}>
                    <Text style={styles.postIdText}>#{post.id}</Text>
                  </View>
                  <Text style={styles.postTitle}>{post.title}</Text>
                </View>
                <Text style={styles.postBody}>{post.body}</Text>
              </View>
            </View>
          )}

          {comments.length > 0 && (
            <View style={styles.commentsSection}>
              <View style={styles.commentsHeader}>
                <Text style={styles.commentsTitle}>💬 Comentários</Text>
                <View style={styles.commentsCountBadge}>
                  <Text style={styles.commentsCountText}>{comments.length}</Text>
                </View>
              </View>
              
              {comments.map((comment, index) => (
                <View key={comment.id} style={[styles.commentCard, { marginTop: index === 0 ? 0 : 12 }]}>
                  <View style={styles.commentGlow} />
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>👤 {comment.email}</Text>
                    <Text style={styles.commentId}>#{comment.id}</Text>
                  </View>
                  <Text style={styles.commentBody}>{comment.body}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
    position: 'relative',
  },
  gradientLayer1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: '#4f46e5', // Azul mais escuro
    opacity: 0.8,
  },
  gradientLayer2: {
    position: 'absolute',
    top: '30%',
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: '#667eea', // Azul principal
    opacity: 0.7,
  },
  gradientLayer3: {
    position: 'absolute',
    top: '70%',
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: '#93c5fd', // Azul claro
    opacity: 0.6,
  },
  gradientLayer4: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '20%',
    backgroundColor: '#e0e7ff', // Azul muito claro
    opacity: 0.4,
  },
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    fontWeight: '400',
  },
  searchSection: {
    marginBottom: 30,
  },
  input: {
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  button: {
    marginBottom: 16,
    borderRadius: 16,
    paddingVertical: 12,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  error: {
    color: '#ef4444',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
  },
  postContainer: {
    marginBottom: 30,
  },
  postCard: {
    borderRadius: 24,
    padding: 28,
    backgroundColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
  },
  postGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    opacity: 0.5,
    zIndex: -1,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  postIdBadge: {
    backgroundColor: '#667eea',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    marginRight: 16,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  postIdText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  postTitle: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    lineHeight: 28,
  },
  postBody: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 26,
  },
  commentsSection: {
    marginTop: 10,
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  commentsTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  commentsCountBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  commentsCountText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '700',
  },
  commentCard: {
    borderRadius: 20,
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
  },
  commentGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    opacity: 0.3,
    zIndex: -1,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  commentAuthor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#667eea',
    flex: 1,
  },
  commentId: {
    fontSize: 13,
    color: '#9ca3af',
    fontWeight: '500',
  },
  commentBody: {
    fontSize: 15,
    color: '#4b5563',
    lineHeight: 24,
  },
});
