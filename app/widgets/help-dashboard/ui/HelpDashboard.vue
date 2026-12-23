<script setup lang="ts">
import {
  PersonCard,
  services,
} from "~/entities/help";
import Footer from "~/widgets/footer/ui/footer.vue";
import Header from "~/widgets/header/ui/header.vue";

import { useHelpDashboard } from "../model/useHelpDashboard";
import UiButton from "~/shared/ui/UiButton.vue";
import UiIcon from "~/shared/ui/UiIcon.vue";
import UiInput from "~/shared/ui/UiInput.vue";
import UiModal from "~/shared/ui/UiModal.vue";
import UiSelect from "~/shared/ui/UiSelect.vue";
import UiTextarea from "~/shared/ui/UiTextarea.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
const {
  theme, store, tab, search, filter, selected, service, date, time, kind,
  stage, socialPerson, socialType, socialResult, people, today, openPerson,
  submitRequest, addCheck,
} = useHelpDashboard();
</script>

<template>
  <div class="app-shell" :class="{ 'theme-dark': theme === 'dark' }">
    <main id="home">
      <Header v-model="tab" />
      <template v-if="tab === 'people'">
        <section class="hero">
          <div class="hero-copy">
            <UiTypography class="eyebrow"
              ><UiIcon class="spark">✳</UiIcon> ДОБРО НАЧИНАЕТСЯ С
              ЛЮДЕЙ</UiTypography
            >
            <h1>Быть рядом —<br /><em>уже помощь.</em></h1>
            <UiTypography block>
              Иногда простые вещи значат очень много. Подарите своё время и
              заботу тем, кому они сейчас нужны.
            </UiTypography>
            <div class="hero-actions">
              <a class="button primary" href="#people"
                >Найти, кому помочь <UiTypography>↗</UiTypography></a
              ><a class="text-link" href="#how"
                >Как это работает <UiTypography>↓</UiTypography></a
              >
            </div>
            <div class="hero-note">
              <UiTypography class="avatar-stack"
                ><i>В</i><i>Н</i><i>А</i></UiTypography
              ><UiTypography
                ><strong>Маленькие дела</strong><br />меняют чью-то
                жизнь</UiTypography
              >
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <UiTypography block class="art-sun">✳</UiTypography>
            <div class="art-arch">
              <UiTypography class="art-heart">♥</UiTypography
              ><UiTypography class="art-hand">✿</UiTypography>
            </div>
            <div class="art-note">
              <UiTypography>♡</UiTypography>
              <UiTypography
                ><strong>Забота рядом</strong><br />начинается с
                вас</UiTypography
              >
            </div>
            <UiTypography block class="art-caption"
              >ДОБРО ОБЪЕДИНЯЕТ НАС</UiTypography
            >
          </div>
        </section>
        <section id="how" class="how">
          <div>
            <UiTypography class="section-kicker">ВСЁ ОЧЕНЬ ПРОСТО</UiTypography>
            <h2>Три шага навстречу</h2>
          </div>
          <div class="step">
            <b>01</b>
            <div>
              <strong>Выберите человека</strong>
              <UiTypography block
                >Посмотрите, кому и какая помощь нужна.</UiTypography
              >
            </div>
          </div>
          <div class="step">
            <b>02</b>
            <div>
              <strong>Получите разрешение</strong>
              <UiTypography block
                >Социальная служба согласует взаимодействие.</UiTypography
              >
            </div>
          </div>
          <div class="step">
            <b>03</b>
            <div>
              <strong>Договоритесь о встрече</strong>
              <UiTypography block>Выберите удобные дату и время.</UiTypography>
            </div>
          </div>
        </section>
        <section id="people" class="people-section">
          <div class="section-heading">
            <div>
              <UiTypography class="section-kicker"
                >ТЕПЛО СОВСЕМ РЯДОМ</UiTypography
              >
              <h2>Кому нужна помощь</h2>
              <UiTypography block
                >Выберите человека, которому хотите помочь</UiTypography
              >
            </div>
            <UiTypography class="people-total"
              >{{ people.length }} человека рядом
              <UiTypography>↗</UiTypography></UiTypography
            >
          </div>
          <div class="filters">
            <label class="search"
              ><UiTypography>⌕</UiTypography
              ><UiInput
                v-model="search"
                placeholder="Поиск по имени, району или помощи"
                aria-label="Поиск по имени, району или помощи"
            /></label>
            <div class="filter-buttons" aria-label="Вид помощи">
              <UiButton
                v-for="item in ['Все', 'Волонтёрство', 'Платная помощь']"
                :key="item"
                :class="{ selected: filter === item }"
                @click="filter = item"
              >
                {{ item }}
              </UiButton>
            </div>
          </div>
          <div class="cards">
            <PersonCard
              v-for="person in people"
              :key="person.id"
              :person="person"
              @open="openPerson"
            />
          </div>
          <UiTypography block v-if="!people.length" class="empty">
            Никого не нашли. Попробуйте изменить поиск или фильтр.
          </UiTypography>
        </section>
        <section class="bottom-banner">
          <UiIcon class="banner-star">✳</UiIcon>
          <div>
            <UiTypography class="section-kicker"
              >ДОБРО ПРИНИМАЕТ РАЗНЫЕ ФОРМЫ</UiTypography
            >
            <h2>Помогать можно по-разному</h2>
            <UiTypography block>
              Время, внимание или поддержка благотворительных инициатив — важно
              каждое участие.
            </UiTypography>
          </div>
          <UiButton class="button light" @click="tab = 'charity'">
            О благотворительности ↗
          </UiButton>
        </section>
      </template>
      <section v-else-if="tab === 'requests'" class="inner-page">
        <UiTypography class="section-kicker">ВАШИ ДОБРЫЕ ДЕЛА</UiTypography>
        <h1>Мои заявки<UiTypography class="brand-dot">.</UiTypography></h1>
        <UiTypography block class="lead"
          >Здесь будут встречи, которые вы запланировали.</UiTypography
        >
        <div v-if="!store.requests.length" class="empty-panel">
          <UiTypography block class="empty-icon">♡</UiTypography>
          <h2>Здесь пока тихо</h2>
          <UiTypography block
            >Выберите человека и предложите свою помощь.</UiTypography
          >
          <UiButton class="button primary" @click="tab = 'people'">
            Найти, кому помочь ↗
          </UiButton>
        </div>
        <div v-else class="list">
          <article
            v-for="request in store.requests"
            :key="request.id"
            class="list-card"
          >
            <div>
              <UiTypography class="badge">Демонстрационная заявка</UiTypography>
              <h3>{{ request.person }}</h3>
              <UiTypography block
                >{{ request.service }} · {{ request.kind }}</UiTypography
              >
              <strong>{{ request.date }} в {{ request.time }}</strong>
            </div>
          </article>
        </div>
      </section>
      <section v-else-if="tab === 'social'" class="inner-page">
        <UiTypography class="section-kicker">ВНИМАНИЕ И ЗАБОТА</UiTypography>
        <h1>
          Социальная служба<UiTypography class="brand-dot">.</UiTypography>
        </h1>
        <UiTypography block class="lead"
          >Отмечайте результаты звонков и посещений подопечных.</UiTypography
        >
        <div class="social-grid">
          <div class="surface">
            <h2>Новая проверка</h2>
            <form @submit.prevent="addCheck">
              <label
                >Подопечный<UiSelect v-model="socialPerson" required>
                  <option disabled value="">Выберите человека</option>
                  <option v-for="person in store.people" :key="person.id">
                    {{ person.name }}
                  </option>
                </UiSelect></label
              ><label
                >Способ проверки<UiSelect v-model="socialType">
                  <option>Звонок</option>
                  <option>Посещение</option>
                </UiSelect></label
              ><label
                >Результат<UiTextarea
                  v-model="socialResult"
                  required
                  placeholder="Как дела и какая помощь нужна?"
                ></UiTextarea></label
              ><UiButton class="button primary" type="submit">
                Сохранить результат ↗
              </UiButton>
            </form>
          </div>
          <div class="surface">
            <h2>История проверок</h2>
            <UiTypography block v-if="!store.checks.length" class="muted"
              >Записей пока нет.</UiTypography
            >
            <div
              v-for="(check, index) in store.checks"
              :key="index"
              class="check"
            >
              <strong>{{ check.person }}</strong><UiTypography>{{
                check.type
              }}</UiTypography>
              <UiTypography block>{{ check.result }}</UiTypography>
            </div>
          </div>
        </div>
      </section>
      <section v-else class="inner-page charity">
        <UiTypography class="section-kicker">ДОБРО МОЖЕТ БОЛЬШЕ</UiTypography>
        <h1>
          Помощь от сердца<UiTypography class="brand-dot">.</UiTypography>
        </h1>
        <UiTypography block class="lead">
          Поддерживать других можно не только личным участием. Вместе мы можем
          сделать заботу доступнее.
        </UiTypography>
        <div class="charity-cards">
          <article class="surface">
            <UiTypography block class="charity-icon">♡</UiTypography>
            <h2>Поддержать фонд</h2>
            <UiTypography block>
              Помогите благотворительным организациям заботиться о тех, кому это
              необходимо.
            </UiTypography>
            <UiTypography class="badge">Скоро появится</UiTypography>
          </article>
          <article class="surface">
            <UiTypography block class="charity-icon">✳</UiTypography>
            <h2>Подарить своё время</h2>
            <UiTypography block>
              Даже одна прогулка или разговор могут сделать чей-то день теплее.
            </UiTypography>
            <UiButton class="text-link" @click="tab = 'people'">
              Выбрать человека ↗
            </UiButton>
          </article>
        </div>
        <UiTypography block class="muted"
          >Денежные переводы пока не подключены.</UiTypography
        >
      </section>
    </main>
    <Footer v-model="tab" />
    <UiModal
      v-if="selected"
      :aria-label="`Карточка: ${selected.name}`"
      @close="selected = null"
    >
      <UiButton class="close" aria-label="Закрыть" @click="selected = null">
        ×</UiButton
      ><template v-if="stage === 'card'"
        ><UiTypography class="section-kicker"
          >КАРТОЧКА ПОДОПЕЧНОГО</UiTypography
        >
        <div class="modal-person">
          <div class="avatar small" :class="selected.color">
            <UiTypography>{{ selected.initials }}</UiTypography>
          </div>
          <div>
            <h2>{{ selected.name }}</h2>
            <UiTypography block
              >{{ selected.age }} лет · {{ selected.location }}</UiTypography
            >
          </div>
        </div>
        <UiTypography block>{{ selected.about }}</UiTypography>
        <h3>Чем вы можете помочь?</h3>
        <div class="service-grid">
          <UiButton
            v-for="item in services"
            :key="item.label"
            :class="{ chosen: service === item.label }"
            @click="service = item.label"
          >
            <UiTypography>{{ item.icon }}</UiTypography>{{ item.label }}
          </UiButton>
        </div>
        <div class="notice">
          <strong>Разрешение социальной службы</strong>
          <UiTypography block v-if="selected.permission === 'approved'">
            В демонстрационном сценарии взаимодействие разрешено. Можно выбрать
            дату и время.
          </UiTypography>
          <UiTypography block v-else-if="selected.permission === 'denied'">
            В демонстрационном сценарии взаимодействие не разрешено. Выберите
            другого человека.
          </UiTypography>
          <UiTypography block v-else>
            В демонстрационном сценарии решение ещё не получено. Выберите
            другого человека.
          </UiTypography>
        </div>
        <UiButton
          v-if="selected.permission === 'approved'"
          class="button primary wide"
          :disabled="!service"
          @click="stage = 'schedule'"
        >
          Выбрать дату и время ↗</UiButton
        ><UiButton v-else class="button primary wide" @click="selected = null">
          Выбрать другого человека ↗
        </UiButton>
        <div class="medical">
          <strong>Нужна медицинская помощь?</strong>
          <UiTypography block>
            В экстренной ситуации позвоните <a href="tel:112">112</a> или
            <a href="tel:103">103</a>. Для вызова врача обратитесь в свою
            поликлинику. Сервис не отправляет вызовы.
          </UiTypography>
        </div></template
      ><template v-else-if="stage === 'schedule'"
        ><UiButton class="back" @click="stage = 'card'">
          ← Назад к карточке</UiButton
        ><UiTypography class="section-kicker"
          >ДОГОВОРИМСЯ О ВСТРЕЧЕ</UiTypography
        >
        <h2>Выберите дату и время</h2>
        <UiTypography block>{{ selected.name }} · {{ service }}</UiTypography>
        <form @submit.prevent="submitRequest">
          <label
            >Вид помощи<UiSelect v-model="kind">
              <option v-if="selected.kind !== 'paid'">
                Волонтёрская помощь
              </option>
              <option v-if="selected.kind !== 'volunteer'">
                Платная помощь
              </option>
            </UiSelect></label
          ><label
            >Дата<UiInput
              v-model="date"
              type="date"
              :min="today"
              required /></label
          ><label>Время<UiInput v-model="time" type="time" required /></label
          ><UiButton class="button primary wide" type="submit">
            Создать заявку ↗
          </UiButton>
        </form>
        <UiTypography block class="fine">
          Это демонстрация: заявка не отправляется, время не согласуется с
          получателем.
        </UiTypography></template
      ><template v-else
        ><UiTypography block class="success-icon">✓</UiTypography>
        <h2>Заявка создана</h2>
        <UiTypography block
          >Демонстрационная заявка добавлена в раздел «Мои
          заявки».</UiTypography
        >
        <UiButton
          class="button primary wide"
          @click="
            selected = null;
            tab = 'requests';
          "
        >
          Посмотреть мои заявки ↗
        </UiButton></template
      >
    </UiModal>
  </div>
</template>
