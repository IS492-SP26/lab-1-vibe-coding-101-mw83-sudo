import pygame
import sys

# Initialize Pygame
pygame.init()

# Screen dimensions
SCREEN_WIDTH = 800
SCREEN_HEIGHT = 600

# Colors
BLACK = (0, 0, 0)
WHITE = (255, 255, 255)

# Create the screen
screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
pygame.display.set_caption("Ping Pong")

# Game objects
ball = pygame.Rect(SCREEN_WIDTH / 2 - 15, SCREEN_HEIGHT / 2 - 15, 30, 30)
player1 = pygame.Rect(SCREEN_WIDTH - 20, SCREEN_HEIGHT / 2 - 70, 10, 140)
player2 = pygame.Rect(10, SCREEN_HEIGHT / 2 - 70, 10, 140)

# Game variables
ball_speed_x = 7
ball_speed_y = 7
player_speed = 0
player2_speed = 0

# Score
player1_score = 0
player2_score = 0
font = pygame.font.Font(None, 74)

def ball_restart():
    global ball_speed_x, ball_speed_y
    ball.center = (SCREEN_WIDTH/2, SCREEN_HEIGHT/2)
    ball_speed_y *= -1
    ball_speed_x *= -1

# Game loop
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            pygame.quit()
            sys.exit()
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_DOWN:
                player_speed += 7
            if event.key == pygame.K_UP:
                player_speed -= 7
            if event.key == pygame.K_s:
                player2_speed += 7
            if event.key == pygame.K_w:
                player2_speed -= 7
        if event.type == pygame.KEYUP:
            if event.key == pygame.K_DOWN:
                player_speed -= 7
            if event.key == pygame.K_UP:
                player_speed += 7
            if event.key == pygame.K_s:
                player2_speed -= 7
            if event.key == pygame.K_w:
                player2_speed += 7


    # Ball movement
    ball.x += ball_speed_x
    ball.y += ball_speed_y

    # Ball collision with walls
    if ball.top <= 0 or ball.bottom >= SCREEN_HEIGHT:
        ball_speed_y *= -1
    if ball.left <= 0:
        player1_score += 1
        ball_restart()
    if ball.right >= SCREEN_WIDTH:
        player2_score += 1
        ball_restart()


    # Ball collision with paddles
    if ball.colliderect(player1) or ball.colliderect(player2):
        ball_speed_x *= -1

    # Player movement
    player1.y += player_speed
    player2.y += player2_speed

    # Player bounds
    if player1.top <= 0:
        player1.top = 0
    if player1.bottom >= SCREEN_HEIGHT:
        player1.bottom = SCREEN_HEIGHT
    if player2.top <= 0:
        player2.top = 0
    if player2.bottom >= SCREEN_HEIGHT:
        player2.bottom = SCREEN_HEIGHT

    # Drawing
    screen.fill(BLACK)
    pygame.draw.rect(screen, WHITE, player1)
    pygame.draw.rect(screen, WHITE, player2)
    pygame.draw.ellipse(screen, WHITE, ball)
    pygame.draw.aaline(screen, WHITE, (SCREEN_WIDTH / 2, 0), (SCREEN_WIDTH / 2, SCREEN_HEIGHT))

    # Display score
    player1_text = font.render(f"{player1_score}", True, WHITE)
    screen.blit(player1_text, (SCREEN_WIDTH / 2 + 20, 10))
    player2_text = font.render(f"{player2_score}", True, WHITE)
    screen.blit(player2_text, (SCREEN_WIDTH / 2 - 45, 10))


    # Update the screen
    pygame.display.flip()

    # Control the game speed
    pygame.time.Clock().tick(60)
